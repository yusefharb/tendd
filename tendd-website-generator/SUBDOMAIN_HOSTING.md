# Subdomain Hosting Configuration

To host the trader sites on subdomains like `[business].tenddapp.uk`, the following infrastructure is required:

## 1. DNS Configuration
Set up a Wildcard A Record pointing to the Tendd edge server or load balancer:
- **Type**: `A`
- **Name**: `*`
- **Value**: `[Your-Server-IP]`

## 2. SSL/TLS
Use a Wildcard SSL certificate (e.g., via Let's Encrypt with DNS validation) to support HTTPS on all subdomains.

## 3. Reverse Proxy (Nginx Example)
Configure Nginx to dynamically serve files based on the subdomain.

```nginx
server {
    listen 80;
    listen 443 ssl;
    server_name ~^(?<subdomain>.+)\.tenddapp\.uk$;

    ssl_certificate /path/to/wildcard.crt;
    ssl_certificate_key /path/to/wildcard.key;

    root /home/team/shared/tendd-website-generator/output/$subdomain;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}

# Main Site
server {
    listen 80;
    listen 443 ssl;
    server_name tenddapp.uk www.tenddapp.uk;
    
    root /home/team/shared/tendd-landing/dist;
    index index.html;
}
```

## 4. Platform API Integration
The Platform API should ensure that when a new trader signs up, their unique `slug` is used to create the directory in `/home/team/shared/tendd-website-generator/output/[slug]`.
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
/home/engine/.bashrc: line 1: syntax error near unexpected token `('
/home/engine/.bashrc: line 1: `. /etc/profile.d/workload-containment.shn# ~/.bashrc: executed by bash(1) for non-login shells.'
