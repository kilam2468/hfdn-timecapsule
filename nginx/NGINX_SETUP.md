# Nginx Setup for HFDN Timecapsule (hfdn.dev)

## Prerequisites
- Ubuntu/Debian server with root access
- Domain name (hfdn.dev) pointed to your server's IP
- Nginx installed
- Certbot installed for SSL

## Installation Steps

### 1. Install Nginx (if not already installed)
```bash
sudo apt update
sudo apt install nginx
```

### 2. Install Certbot for SSL
```bash
sudo apt install certbot python3-certbot-nginx
```

### 3. Copy the HTTP-only nginx configuration (for initial setup)
```bash
sudo cp nginx/hfdn.dev-http-only.conf /etc/nginx/sites-available/hfdn.dev
sudo ln -s /etc/nginx/sites-available/hfdn.dev /etc/nginx/sites-enabled/
```

### 4. Test nginx configuration
```bash
sudo nginx -t
```

### 5. Start/reload nginx
```bash
sudo systemctl reload nginx
```

### 6. Get SSL certificate
```bash
sudo certbot --nginx -d hfdn.dev -d www.hfdn.dev
```

**Note:** Certbot will automatically update your nginx config to add HTTPS. Alternatively, after getting the certificate, you can manually switch to the full HTTPS config:

```bash
sudo cp nginx/hfdn.dev.conf /etc/nginx/sites-available/hfdn.dev
sudo nginx -t
sudo systemctl reload nginx
```

### 7. Build and run the application
```bash
# Install dependencies
npm install

# Build for production
npm run build

# Run preview server (serves the built app on port 4174)
npm run preview
```

### 8. Set up as a systemd service (optional but recommended)

Create a service file:
```bash
sudo nano /etc/systemd/system/hfdn-timecapsule.service
```

Add the following content:
```ini
[Unit]
Description=HFDN Timecapsule Website
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/hfdn-timecapsule
ExecStart=/usr/bin/npm run preview
Restart=on-failure
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

Enable and start the service:
```bash
sudo systemctl enable hfdn-timecapsule
sudo systemctl start hfdn-timecapsule
sudo systemctl status hfdn-timecapsule
```

## Firewall Configuration
```bash
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

## SSL Certificate Auto-Renewal
Certbot automatically sets up a renewal timer. You can test it with:
```bash
sudo certbot renew --dry-run
```

## Troubleshooting

### Check nginx logs
```bash
sudo tail -f /var/log/nginx/hfdn.dev.error.log
sudo tail -f /var/log/nginx/hfdn.dev.access.log
```

### Check if the app is running
```bash
curl http://localhost:4174
```

### Restart services
```bash
sudo systemctl restart nginx
sudo systemctl restart hfdn-timecapsule
```
