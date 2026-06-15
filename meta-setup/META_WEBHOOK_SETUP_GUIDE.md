# Meta (Facebook/Instagram) DM Webhooks — Production Setup Guide

This guide covers setting up real Meta webhooks for Messenger and Instagram DM lead capture.

## Overview

```
Customer DMs business page
        │
        ▼
┌─────────────────────────────────────┐
│  Meta/Facebook Platform             │
│  Sends webhook to integrations      │
└──────────┬──────────────────────────┘
           │
           ▼
┌─────────────────────────────────────┐
│  Integrations Service               │
│  /api/webhooks/meta                 │
│  • Verifies webhook (GET)           │
│  • Receives messages (POST)         │
│  • Captures lead from DM            │
└──────────┬──────────────────────────┘
           │
           ▼
┌─────────────────────────────────────┐
│  Lead Pipeline                      │
│  • Creates/updates lead             │
│  • Source: social_dm                │
│  • Available for booking flow       │
└─────────────────────────────────────┘
```

## Prerequisites

1. **Facebook Business Page** — You need a page on Facebook
2. **Instagram Business Account** — Connected to the same Facebook page (optional)
3. **Facebook Developer Account** — [developers.facebook.com](https://developers.facebook.com)
4. **Integrations Service running** — At a publicly accessible HTTPS URL
5. **Meta App created** — Follow steps below

## Setup Steps

### Step 1: Create a Meta App

1. **Go to** [developers.facebook.com/apps](https://developers.facebook.com/apps)
2. **Click** "Create App"
3. **Select** "Business" as app type
4. **Fill in**:
   - App Name: `Tendd DM Integration`
   - Contact Email: your email
   - Business: link your business manager account
5. **Click** "Create App"

### Step 2: Add Messenger Product

1. In your app dashboard, click **"Add Product"**
2. Find **"Messenger"** and click **"Set Up"**

### Step 3: Generate Page Access Token

1. Under **Messenger > Settings**:
   - Find **"Access Tokens"** section
   - Click **"Add or Remove Pages"**
   - Select your Facebook page
   - Click **"Generate Token"**
2. **Copy the token** — this is `META_PAGE_ACCESS_TOKEN`
3. **IMPORTANT**: This token expires in 60-90 days. You'll need to refresh it periodically.

### Step 4: Configure Webhook

1. Under **Messenger > Settings > Webhooks**:
   - Click **"Setup Webhooks"**
   - **Callback URL**: `https://integrations.tenddapp.uk/api/webhooks/meta`
   - **Verify Token**: `tendd-meta-verify-2025` (or any string you set as `META_VERIFY_TOKEN`)
   - **Subscription Fields**: Check:
     - `messages`
     - `messaging_optins`
     - `messaging_postbacks`
   - Click **"Verify and Save"**

2. **Select the page** to subscribe:
   - Choose your page from the dropdown
   - Click **"Subscribe"**

### Step 5: Add Instagram (Optional)

1. In app dashboard, click **"Add Product"**
2. Find **"Instagram"** and click **"Set Up"**
3. Under **Instagram > Settings > Webhooks**:
   - Same callback URL and verify token as above
   - Subscribe to: `messages` and `comments`

### Step 6: Configure Your .env

Add these to `/home/team/shared/integrations-service/.env`:

```env
META_PAGE_ACCESS_TOKEN=EAAx...your-token-here
META_VERIFY_TOKEN=tendd-meta-verify-2025
META_APP_SECRET=your-app-secret-from-dashboard
```

### Step 7: Restart Integrations Service

```bash
cd /home/team/shared/integrations-service
pkill -f "node src/index.js" || true
nohup node src/index.js > /tmp/integrations-service.log 2>&1 &
```

## Verify the Setup

### Send a Test Message

1. Open your Facebook page in Messenger
2. Send a message to the page (e.g., "Hi, how much for a bathroom re-tile?")
3. Check the integrations service logs:

```bash
tail -f /tmp/integrations-service.log
```

You should see:
```
[Webhook] Meta DM from 123456789: "Hi, how much for a bathroom re-tile?"
[Pipeline] 📥 New lead captured from social_dm: ...
```

### Verify Webhook with curl

```bash
# Test webhook verification (GET)
curl -v "https://integrations.tenddapp.uk/api/webhooks/meta?hub.mode=subscribe&hub.verify_token=tendd-meta-verify-2025&hub.challenge=CHALLENGE_ACCEPTED"

# Expected response: "CHALLENGE_ACCEPTED" (the challenge value)
```

## Auto-Reply Setup

The webhook currently captures leads. To enable AI auto-replies, the Chatbot AI Specialist's prompt at `/home/team/shared/ai-configs/social-dm-prompt.md` provides the conversation logic.

To implement auto-replies, the webhook handler needs to:

1. Receive the incoming DM
2. Run it through the AI with the social DM prompt
3. Send the response back via Meta's Send API

### Send API Example

```javascript
// In integrations service, after receiving a DM:
const axios = require('axios')

async function sendReply (recipientId, messageText) {
  await axios.post(
    `https://graph.facebook.com/v21.0/me/messages`,
    {
      recipient: { id: recipientId },
      message: { text: messageText }
    },
    {
      params: { access_token: process.env.META_PAGE_ACCESS_TOKEN }
    }
  )
}
```

To enable this, the Chatbot team needs to integrate their AI service with this endpoint in the webhook handler.

## Token Refresh

Page access tokens expire. Use this long-lived token flow:

### Get a Long-Lived Token (60 days)

```bash
curl -X GET "https://graph.facebook.com/v21.0/oauth/access_token?grant_type=fb_exchange_token&client_id=YOUR_APP_ID&client_secret=YOUR_APP_SECRET&fb_exchange_token=SHORT_LIVED_TOKEN"
```

### Extend Beyond 60 Days

You need to use Facebook's `page_mention` webhook to get auto-refresh, or re-authenticate manually every 60 days.

## Troubleshooting

### Webhook verification fails (403)
- Check that `META_VERIFY_TOKEN` in your .env matches what you entered in Meta dashboard
- Verify the integrations service is running and publicly accessible
- Check logs: `tail -f /tmp/integrations-service.log`

### Messages received but no lead created
- Check the webhook payload structure — Meta may send a different format for Instagram vs Messenger
- The webhook handler expects `entry[0].messaging[0]` format (Messenger)
- Instagram uses `entry[0].changes[0].value` format — needs separate handling

### Can't subscribe the page
- Ensure your app is in "Live" mode (not "Development")
- Go to App Dashboard → Settings → Basic → make sure the app is public
- You need `pages_manage_metadata` and `pages_messaging` permissions

### Instagram DMs not working
- Instagram Business Account must be connected to your Facebook page
- Go to Page Settings → Instagram → ensure it's linked
- The webhook subscription must list Instagram separately