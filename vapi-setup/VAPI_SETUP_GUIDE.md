# Vapi.ai Voice Agent — Production Setup Guide

This guide covers the real-world configuration of Vapi.ai voice agents for Tendd traders.

## Overview

```
Caller dials trader's number
        │
        ▼
┌─────────────────────────────────────┐
│  Twilio (inbound call)              │
│  Voice URL → POST to integrations   │
└──────────┬──────────────────────────┘
           │
           ▼
┌─────────────────────────────────────┐
│  Integrations Service               │
│  /api/webhooks/twilio/voice-        │
│  fallback                           │
│                                     │
│  Option A: Direct Vapi forwarding   │
│  (TwiML → Stream to Vapi.ai WS)     │
│                                     │
│  Option B: Twilio → Vapi phone num  │
│  (Vapi has its own Twilio number)   │
└──────────┬──────────────────────────┘
           │
           ▼
┌─────────────────────────────────────┐
│  Vapi.ai AI Agent                   │
│  • Answers call                     │
│  • Runs receptionist prompt         │
│  • Captures lead info               │
│  • Calls captureLead tool           │
│  • Sends webhook to integrations    │
└──────────┬──────────────────────────┘
           │
           ▼
┌─────────────────────────────────────┐
│  Integrations Service (webhook)     │
│  /api/webhooks/vapi                 │
│  • Creates lead from call data      │
│  • Triggers missed-call text-back   │
│  • Pushes to lead pipeline          │
└─────────────────────────────────────┘
```

## Prerequisites

1. **Vapi.ai account** — Sign up at [vapi.ai](https://vapi.ai)
2. **API Key** — Generate from Settings > API Keys
3. **Twilio account** — With a phone number purchased
4. **Integrations Service running** — At a publicly accessible URL (ngrok for dev, deployed for prod)

## Setup Steps

### Step 1: Run the setup script

```bash
# Set your API key
export VAPI_API_KEY="your-vapi-api-key"

# Set the webhook base URL (your integrations service)
export TENDD_WEBHOOK_BASE_URL="https://integrations.tenddapp.uk"

# Optional: Customise trader details
export TRADER_NAME="Ace Plumbing"
export BUSINESS_NAME="Ace Plumbing & Heating"
export TRADER_SERVICES="plumbing, heating, gas, drains"
export TRADER_PHONE="+447700900000"
export TRADER_BOOKING_LINK="https://aceplumbing.tenddapp.uk/book"

# Run the setup
node /home/team/shared/vapi-setup/setup-vapi-agent.js
```

### Step 2: Configure Twilio → Vapi Forwarding (Option A)

1. **Go to Twilio Console** → Phone Numbers → Manage → Your number
2. **Voice Configuration** → Set "When a call comes in" to:
   - **Webhook** → `POST`
   - **URL**: `https://integrations.tenddapp.uk/api/webhooks/twilio/voice-fallback`
3. The integrations service will attempt to connect the call to Vapi.ai via WebSocket stream

### Step 3: Or Use Vapi's Built-in Phone Number (Option B — Recommended)

1. **Vapi Dashboard** → Phone Numbers → Buy Number
2. Select a UK number
3. Vapi automatically handles inbound calls through its own Twilio integration
4. Configure webhook URL in Vapi Dashboard → Your Agent → Server URL:
   ```
   POST https://integrations.tenddapp.uk/api/webhooks/vapi
   ```
5. Set the webhook secret to match your `VAPI_WEBHOOK_SECRET`

### Step 4: Verify the Setup

```bash
# Test the webhook endpoint
curl -X POST https://integrations.tenddapp.uk/api/webhooks/vapi \
  -H "Content-Type: application/json" \
  -d '{
    "type": "call.ended",
    "call": {
      "id": "test-call-001",
      "customer": {
        "number": "+447700900001",
        "name": "Test Caller"
      },
      "artifact": { "transcript": "I need a boiler repair" },
      "endedReason": "assistant:success",
      "duration": 45,
      "assistantId": "test-agent"
    }
  }'
```

### Step 5: Review in Vapi Dashboard

Go to [dashboard.vapi.ai](https://dashboard.vapi.ai) → Calls tab.
You should see test calls appearing with transcripts and tool calls.

## Vapi Agent Configuration Reference

### Agent Settings (configured by setup script)

| Setting | Value | Notes |
|---------|-------|-------|
| **Model** | GPT-4o-mini | Fast, cheap, good for receptionist tasks |
| **Temperature** | 0.3 | Low = consistent, professional responses |
| **Voice** | 11labs - Rachel | Clear British English voice |
| **Max Duration** | 300s (5 min) | Enough for lead capture |
| **Silence Timeout** | 15s | Hang up if caller silent |
| **Recording** | Enabled | For quality monitoring |
| **Emotion Detection** | Enabled | Detects urgency/emergency |

### Tools Available to the Agent

The Vapi agent can call these functions during the conversation:

1. **`captureLead`** — Records lead info (name, phone, service, postcode, urgency, description)
   - Called automatically when agent has gathered sufficient info
   - Data is sent via webhook to integrations service

2. **`sendBookingLink`** — Sends the caller an SMS with a booking link
   - Used when caller wants to book immediately
   - Triggers the Twilio SMS service

### Webhook Payloads

The integrations service handles these Vapi.ai webhook events:

| Event | What happens |
|-------|-------------|
| `call.started` | Logged (future: real-time lead tracking) |
| `call.ended` | Lead captured from call data + transcript |
| `call.forwarding-failed` | Missed-call text-back triggered |
| `tool.called` | Logged for debugging |

## Troubleshooting

### Call connects but agent doesn't speak
- Check your Vapi credits/balance
- Verify the OpenAI API key is set in Vapi dashboard
- Check the model is accessible

### No webhooks received
- Verify `TENDD_WEBHOOK_BASE_URL` is publicly accessible
- Check Vapi dashboard → Agent → Server URL is set correctly
- Look at integrations service logs: `tail -f /tmp/integrations-service.log`

### Agent says wrong things
- Update the system prompt in `buildAgentConfig()` in `setup-vapi-agent.js`
- Re-run the setup script to push changes
- The prompt at `/home/team/shared/ai-configs/vapi-receptionist-prompt.md` is the source

### Missed-call text-back not firing
- Check `call.endedReason` in Vapi dashboard
- If reason is `assistant:success`, the agent handled it — no text-back needed
- If reason is `assistant:forwarding-failed` or similar, text-back triggers automatically
- Verify Twilio SMS is configured with valid credentials