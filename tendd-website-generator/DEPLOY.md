# Subdomain Deployment Guide

This guide explains how Tendd trader websites are generated, deployed, and served on custom subdomains.

## End-to-End Workflow

1.  **Onboarding**: A trader completes the onboarding flow on the main platform.
2.  **Data Capture**: The platform captures their business details, services, and branding as a JSON object.
3.  **Generation**: The platform calls the `generate.js` script with the trader's data.
4.  **Static Build**: `generate.js` populates the React template, runs a production build, and outputs static assets to a unique directory.
5.  **Subdomain Routing**: The edge server (Nginx) detects the subdomain in the URL and serves the corresponding directory.

## 1. How `generate.js` Works
The script located in `/home/team/shared/tendd-website-generator/generate.js` performs the following steps:
- **Clean State**: Resets the template `index.html` and data files.
- **Data Injection**: Overwrites `src/data/trader.json` with the new trader's information.
- **SEO Optimization**: Updates meta tags in `index.html` based on the trader's business type and description.
- **Build Pipeline**: Executes `npm run build` within the `website-template` directory.
- **Sitemap**: Generates a `sitemap.xml` for the specific subdomain.
- **Output**: Moves the final assets to `./output/<trader-slug>/`.

## 2. Infrastructure Setup

### Wildcard DNS
To support dynamic subdomains (e.g., `plumber.tenddapp.uk`, `electrician.tenddapp.uk`), you must configure a Wildcard DNS record in your provider (Cloudflare, Route53, etc.):

- **Type**: `A`
- **Name**: `*` (asterisk)
- **Value**: `[Your Server IP Address]`

This ensures that any request to a subdomain of `tenddapp.uk` is directed to our web server.

### Wildcard SSL
To provide HTTPS across all subdomains, use a Wildcard SSL Certificate. 
- **Recommendation**: Let's Encrypt with the **DNS-01 challenge**.
- **Coverage**: `*.tenddapp.uk` and `tenddapp.uk`.

## 3. Web Server Routing (Nginx)

Configure Nginx to map the subdomain to the correct folder in the `output/` directory.

```nginx
server {
    listen 443 ssl;
    server_name ~^(?<subdomain>.+)\.tenddapp\.uk$;

    ssl_certificate /etc/letsencrypt/live/tenddapp.uk/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tenddapp.uk/privkey.pem;

    # Dynamically route to the trader's output folder
    root /home/team/shared/tendd-website-generator/output/$subdomain;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 4. Production Deployment Script
The `deploy.js` script acts as the entry point for the platform to trigger a deployment:

```bash
# Usage
node deploy.js <trader-slug>
```

It automates the location of data and the execution of the generator, ensuring the `output/` directory is always up to date with the latest trader information.
