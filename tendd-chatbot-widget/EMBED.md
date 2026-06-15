# Embedding the Tendd Chatbot

To add the AI-powered chatbot and quote generator to any trader's website, add the following script tag to the HTML `<body>`:

```html
<script src="https://tenddapp.uk/widgets/chatbot.js" async></script>
```

## Configuration

The widget automatically detects the trader's identity based on the subdomain (e.g., `plumber.tenddapp.uk`). 

If embedding on a custom external domain, you can specify the `trader-id`:

```html
<div class="tendd-chatbot-container" data-trader-id="demo-trader"></div>
<script src="https://tenddapp.uk/widgets/chatbot.js" async></script>
```

## Features Included
- **Lead Capture**: Automatic POST to `/api/leads`
- **AI Quoting**: Conversational estimates via GPT-4o
- **Instant Booking**: Real-time availability and booking creation
