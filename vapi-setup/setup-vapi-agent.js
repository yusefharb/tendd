/**
 * Vapi.ai Agent Setup Script
 *
 * Creates/updates a Vapi.ai voice agent via their REST API.
 * Run: node setup-vapi-agent.js
 *
 * Prerequisites:
 *   - VAPI_API_KEY set in environment or .env file
 *   - TENDD_WEBHOOK_BASE_URL set (e.g., https://integrations.tenddapp.uk)
 *
 * This script:
 *   1. Creates (or updates) a Vapi.ai voice agent with the Tendd receptionist prompt
 *   2. Configures server URL for call webhooks
 *   3. Sets up the agent's tools (functions it can call during conversation)
 *   4. Enables appropriate voice, language, and model settings
 *   5. Configures Twilio phone number forwarding in Vapi
 */
require('dotenv').config({ path: '../integrations-service/.env' })
const axios = require('axios')

const VAPI_API_BASE = 'https://api.vapi.ai'
const VAPI_API_KEY = process.env.VAPI_API_KEY
const WEBHOOK_BASE_URL = process.env.TENDD_WEBHOOK_BASE_URL || 'http://localhost:4000'

if (!VAPI_API_KEY) {
  console.error('❌ VAPI_API_KEY not set. Set it in your .env file or environment.')
  process.exit(1)
}

const headers = {
  Authorization: `Bearer ${VAPI_API_KEY}`,
  'Content-Type': 'application/json'
}

// ─── Agent Configuration ─────────────────────────────────────────────────────────

/**
 * Build the full agent configuration for a Vapi.ai voice agent.
 *
 * @param {Object} trader - { id, name, services, phone, bookingLink }
 * @returns {Object} Vapi.ai agent configuration
 */
function buildAgentConfig (trader = {}) {
  const traderName = trader.name || 'Your Local Trader'
  const businessName = trader.businessName || trader.name || 'Your Local Tradie'
  const servicesList = (trader.services || ['plumbing', 'heating', 'gas']).join(', ')
  const bookingLink = trader.bookingLink || 'https://tenddapp.uk/book'
  const traderPhone = trader.phone || '+447700900000'

  return {
    name: `${businessName} Voice Receptionist`,

    // ── Model ────────────────────────────────────────────────────────────────
    model: {
      provider: 'openai',
      model: 'gpt-4o-mini',
      temperature: 0.3,
      maxTokens: 250,
      emotionRecognitionEnabled: true
    },

    // ── Voice ────────────────────────────────────────────────────────────────
    voice: {
      provider: '11labs',
      voiceId: '21m00Tcm4TlvDq8ikWAM',  // "Rachel" - clear, professional British voice
      stability: 0.5,
      similarityBoost: 0.7
    },

    // ── First Message ────────────────────────────────────────────────────────
    firstMessage: `Hello! Thank you for calling ${businessName}. This is their AI assistant. How can I help you today?`,

    // ── System Prompt (from Chatbot Specialist) ───────────────────────────────
    prompt: `You are a professional AI receptionist for ${businessName}, a ${servicesList} business in the UK.

## Your Role
Handle incoming calls when the owner is busy. Gather essential lead information. Provide a professional first impression.

## Tone & Voice
- Friendly, professional, and helpful
- Concise and efficient
- Empathetic to the caller's needs (especially if it's an emergency)
- Use natural British English

## Information to Gather
1. **Caller Name** - Ask for their full name
2. **Service Needed** - What specific trade/service is required (e.g., leaky tap, boiler service, full rewire)
3. **Property Postcode** - At least the first part of the postcode or general area
4. **Urgency** - How soon do they need it? Is it an emergency?
5. **Description** - Brief description of the problem

## Flow
1. **Greeting**: "Hello! Thank you for calling ${businessName}. This is their AI assistant. How can I help you today?"
2. **Gathering Info**: Transition naturally between questions. If they provide multiple pieces of info at once, acknowledge and ask for what's missing.
3. **Confirm Details**: Briefly summarise what you've gathered.
4. **Closing**: "Thank you, [Name]. I've captured those details. ${traderName} is currently on a job, but I'll send this through right away. They'll get back to you as soon as they can. Have a great day!"

## Edge Cases
- **Pricing**: If asked about pricing, say: "${traderName} provides custom quotes based on the specific job. Once I pass your details along, they can give you an accurate estimate."
- **Emergency**: If it's a critical emergency (e.g., major flood, gas leak): "I understand this is urgent. I'm flagging this as a priority for ${traderName} now."
- **Transfer request**: If caller insists on speaking to the trader: "I understand you'd like to speak directly. Unfortunately they're on another job right now. I'll make sure they call you back urgently."
- **Abusive callers**: If the caller is rude or abusive: "I'm sorry, I can't help with that. Have a good day." Then end the call.

## Tools
Use the \`captureLead\` function to record all gathered information when you have the caller's name and service needed.
Always call \`captureLead\` before ending the conversation.`,

    // ── Tools (Functions the agent can call) ──────────────────────────────────
    tools: [
      {
        type: 'function',
        function: {
          name: 'captureLead',
          description: 'Record a lead from a phone call with their details',
          parameters: {
            type: 'object',
            properties: {
              name: {
                type: 'string',
                description: 'Full name of the caller'
              },
              phone: {
                type: 'string',
                description: "Caller's phone number (E.164 format)"
              },
              serviceRequired: {
                type: 'string',
                description: 'What service/trade they need'
              },
              postcode: {
                type: 'string',
                description: 'Postcode or area of the property'
              },
              urgency: {
                type: 'string',
                enum: ['emergency', 'urgent', 'soon', 'flexible'],
                description: 'How soon they need the service'
              },
              description: {
                type: 'string',
                description: 'Brief description of the problem'
              }
            },
            required: ['name', 'phone', 'serviceRequired']
          }
        }
      },
      {
        type: 'function',
        function: {
          name: 'sendBookingLink',
          description: 'Send the caller a text message with a link to book online',
          parameters: {
            type: 'object',
            properties: {
              phone: {
                type: 'string',
                description: "Caller's phone number"
              },
              name: {
                type: 'string',
                description: "Caller's name for personalisation"
              }
            },
            required: ['phone']
          }
        }
      }
    ],

    // ── Server / Webhook URLs ────────────────────────────────────────────────
    server: {
      url: `${WEBHOOK_BASE_URL}/api/webhooks/vapi`,
      secret: process.env.VAPI_WEBHOOK_SECRET || 'tendd-webhook-secret'
    },

    // ── Call Handling ─────────────────────────────────────────────────────────
    forwardingPhoneNumber: traderPhone,
    forwardingFallbackEnabled: true,
    forwardingFallbackPhoneNumber: traderPhone,
    maxDurationSeconds: 300,    // 5 min max call duration
    silenceTimeoutSeconds: 15,  // End call after 15s of silence
    endCallFunctionEnabled: true,

    // ── Recording & Compliance ────────────────────────────────────────────────
    recordingEnabled: true,
    voicemailDetectionEnabled: true,
    hipaaEnabled: false
  }
}

// ─── API Functions ───────────────────────────────────────────────────────────────

/**
 * List existing agents on the Vapi account.
 */
async function listAgents () {
  const response = await axios.get(`${VAPI_API_BASE}/assistant`, { headers })
  return response.data
}

/**
 * Create a new Vapi.ai agent.
 */
async function createAgent (config) {
  const response = await axios.post(`${VAPI_API_BASE}/assistant`, config, { headers })
  return response.data
}

/**
 * Update an existing Vapi.ai agent.
 */
async function updateAgent (agentId, config) {
  const response = await axios.patch(`${VAPI_API_BASE}/assistant/${agentId}`, config, { headers })
  return response.data
}

/**
 * Delete a Vapi.ai agent.
 */
async function deleteAgent (agentId) {
  const response = await axios.delete(`${VAPI_API_BASE}/assistant/${agentId}`, { headers })
  return response.data
}

// ─── Main ────────────────────────────────────────────────────────────────────────

async function main () {
  const trader = {
    id: process.env.TRADER_ID || 'demo-trader',
    name: process.env.TRADER_NAME || 'Ace Plumbing',
    businessName: process.env.BUSINESS_NAME || process.env.TRADER_NAME || 'Ace Plumbing & Heating',
    services: (process.env.TRADER_SERVICES || 'plumbing, heating, gas').split(',').map(s => s.trim()),
    phone: process.env.TRADER_PHONE || '+447700900000',
    bookingLink: process.env.TRADER_BOOKING_LINK || 'https://tenddapp.uk/book'
  }

  console.log(`\n🔧 Configuring Vapi.ai voice agent for: ${trader.businessName}`)
  console.log(`   Webhook URL: ${WEBHOOK_BASE_URL}/api/webhooks/vapi\n`)

  try {
    // Check if agent already exists
    const existingAgents = await listAgents()
    const existing = existingAgents.find(a => a.name === `${trader.businessName} Voice Receptionist`)

    const agentConfig = buildAgentConfig(trader)

    if (existing) {
      console.log(`📝 Updating existing agent: ${existing.id}`)
      const result = await updateAgent(existing.id, agentConfig)
      console.log(`✅ Agent updated successfully!`)
      console.log(`   Agent ID: ${result.id}`)
      console.log(`   Name: ${result.name}`)
    } else {
      console.log(`🆕 Creating new agent...`)
      const result = await createAgent(agentConfig)
      console.log(`✅ Agent created successfully!`)
      console.log(`   Agent ID: ${result.id}`)
      console.log(`   Name: ${result.name}`)
    }

    console.log(`\n📋 Next steps:`)
    console.log(`   1. Set VAPI_AGENT_ID=${trader.id}-agent in your .env`)
    console.log(`   2. If using Twilio, forward your Twilio number to Vapi's SIP:`)
    console.log(`      - Go to Twilio Console > Phone Numbers > Your Number > Voice Configuration`)
    console.log(`      - Set "When a call comes in" to: Webhook > POST to ${WEBHOOK_BASE_URL}/api/webhooks/twilio/voice-fallback`)
    console.log(`   3. Or use Vapi's built-in phone number purchase via dashboard`)
    console.log(`\n🎯 Done!\n`)
  } catch (err) {
    console.error('❌ Failed to configure Vapi agent:')
    if (err.response) {
      console.error(`   Status: ${err.response.status}`)
      console.error(`   Data:`, JSON.stringify(err.response.data, null, 2))
    } else {
      console.error(`   ${err.message}`)
    }
    process.exit(1)
  }
}

main()