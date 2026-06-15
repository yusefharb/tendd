# Tendd Website Ecosystem

This directory contains the tools and templates for the Tendd website ecosystem, including the trader site generator and the main marketing site.

## 1. Tendd Main Marketing Site
Located in `/home/team/shared/tendd-landing/`.
- **Purpose**: Primary landing page for `tenddapp.uk`.
- **Build**: `cd /home/team/shared/tendd-landing && npm run build`
- **Output**: Static assets are generated in the `dist/` folder.

## 2. Website Generator
The `website-template` directory contains the source code for the individual trader websites.
- **Usage**: 
  - To generate a site manually: `node generate.js <path-to-trader-json>`
  - To deploy a site by slug: `node deploy.js <slug>`

## 3. Deployment Script (`deploy.js`)
The `deploy.js` script automates the generation of a trader's site.
- **Example**: `node deploy.js pristine-plumbing`
- **Logic**: It looks for `trader-[slug].json`, runs the `generate.js` engine, and saves the output to `./output/[slug]`.

## 4. Subdomain Hosting (Production Setup)
Tendd uses wildcard subdomains (`*.tenddapp.uk`) to host individual trader sites.

### Infrastructure Requirements:
- **DNS**: Set up a Wildcard `A` record `*` pointing to the web server IP.
- **SSL**: Obtain a Wildcard SSL certificate (e.g., via Let's Encrypt with DNS-01 challenge).
- **Reverse Proxy (Nginx)**: Configure Nginx to serve files dynamically based on the subdomain.

### Nginx Configuration Example:
```nginx
# Trader Subdomains (*.tenddapp.uk)
server {
    listen 443 ssl;
    server_name ~^(?<subdomain>.+)\.tenddapp\.uk$;

    ssl_certificate /etc/letsencrypt/live/tenddapp.uk/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tenddapp.uk/privkey.pem;

    # Routes to the generated output folder
    root /home/team/shared/tendd-website-generator/output/$subdomain;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}

# Main Marketing Site (tenddapp.uk)
server {
    listen 443 ssl;
    server_name tenddapp.uk www.tenddapp.uk;

    ssl_certificate /etc/letsencrypt/live/tenddapp.uk/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tenddapp.uk/privkey.pem;
    
    root /home/team/shared/tendd-landing/dist;
    index index.html;
}
```

## 5. Directory Structure
- `website-template/`: Source code for trader sites.
- `output/`: Generated production-ready static sites for each trader.
- `generate.js`: Core generation logic.
- `deploy.js`: Deployment wrapper.
- `trader-*.json`: Sample data for different trade archetypes.
