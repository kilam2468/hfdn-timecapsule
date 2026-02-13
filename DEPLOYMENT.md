# HFDN Timecapsule - Deployment Guide

## Quick Start

### Development
```bash
npm install
npm run dev
```

The site will be available at `http://localhost:5173`

### Production Build
```bash
npm run build
npm run preview
```

The preview server runs on port 4174.

## Adding Videos

### Video Data Structure
Edit `src/data/videos.json` to add your YouTube videos and playlists.

#### For Individual Videos:
```json
{
  "type": "video",
  "id": "YOUR_YOUTUBE_VIDEO_ID",
  "title": "Video Title",
  "description": "Video description",
  "thumbnail": "https://img.youtube.com/vi/YOUR_YOUTUBE_VIDEO_ID/maxresdefault.jpg"
}
```

#### For Playlists:
```json
{
  "type": "playlist",
  "id": "YOUR_YOUTUBE_PLAYLIST_ID",
  "title": "Playlist Title",
  "description": "Playlist description",
  "thumbnail": "https://img.youtube.com/vi/FIRST_VIDEO_ID/maxresdefault.jpg"
}
```

### How to Get YouTube IDs

**For Videos:**
- URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- Video ID: `dQw4w9WgXcQ`

**For Playlists:**
- URL: `https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf`
- Playlist ID: `PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf`

### Thumbnail URLs
Use YouTube's thumbnail service:
- `https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg` (highest quality)
- `https://img.youtube.com/vi/VIDEO_ID/hqdefault.jpg` (medium quality)

## Creating Collections

Collections are groups of related videos. Structure:

```json
{
  "collections": [
    {
      "id": "unique-collection-id",
      "title": "Collection Title",
      "description": "Collection description",
      "items": [
        // ... your videos/playlists here
      ]
    }
  ]
}
```

## Server Deployment

### Option 1: Using nginx (Recommended)
See [nginx/NGINX_SETUP.md](nginx/NGINX_SETUP.md) for detailed instructions.

### Option 2: Using PM2
```bash
npm install -g pm2
npm run build
pm2 start "npm run preview" --name hfdn-timecapsule
pm2 save
pm2 startup
```

### Option 3: Using Docker
```bash
# Build the app
docker build -t hfdn-timecapsule .

# Run the container
docker run -d -p 4174:4174 --name hfdn-timecapsule hfdn-timecapsule
```

## Customization

### Colors
Edit `tailwind.config.js` to change the color scheme.

### Fonts
Modify the font family in `tailwind.config.js` or import custom fonts in `index.css`.

### Animations
Adjust animation timing and effects in `tailwind.config.js` under `theme.extend.animation`.

## Environment Variables

Create a `.env` file for any environment-specific settings:
```env
VITE_APP_TITLE=HFDN Timecapsule
VITE_API_URL=https://api.hfdn.dev
```

Access in code: `import.meta.env.VITE_APP_TITLE`

## Troubleshooting

### Videos not loading
- Check that YouTube video IDs are correct
- Ensure videos are set to unlisted or public (not private)
- Verify the embed permissions on YouTube

### Build errors
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Port conflicts
Change the port in `vite.config.js`:
```js
preview: {
  port: 4175, // Change this
  host: true
}
```

## Support

For issues or questions, check:
- Video IDs in `src/data/videos.json`
- Browser console for errors
- Nginx logs at `/var/log/nginx/hfdn.dev.error.log`
