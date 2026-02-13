# HFDN Timecapsule - Video Management Guide

## Quick Reference: Adding Videos

### Step 1: Get Your YouTube Video/Playlist ID

**For a Video:**
```
URL: https://www.youtube.com/watch?v=dQw4w9WgXcQ
ID:  dQw4w9WgXcQ (the part after "v=")
```

**For a Playlist:**
```
URL: https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf
ID:  PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf (the part after "list=")
```

### Step 2: Edit src/data/videos.json

#### Add a New Collection:
```json
{
  "id": "summer-2024",
  "title": "Summer 2024",
  "description": "Our summer adventures",
  "items": []
}
```

#### Add a Video to a Collection:
```json
{
  "type": "video",
  "id": "YOUR_VIDEO_ID",
  "title": "Video Title",
  "description": "What this video is about",
  "thumbnail": "https://img.youtube.com/vi/YOUR_VIDEO_ID/maxresdefault.jpg"
}
```

#### Add a Playlist to a Collection:
```json
{
  "type": "playlist",
  "id": "YOUR_PLAYLIST_ID",
  "title": "Playlist Title",
  "description": "What this playlist contains",
  "thumbnail": "https://img.youtube.com/vi/FIRST_VIDEO_IN_PLAYLIST/maxresdefault.jpg"
}
```

### Complete Example:

```json
{
  "collections": [
    {
      "id": "road-trip-2024",
      "title": "Road Trip 2024",
      "description": "Cross-country adventure with the crew",
      "items": [
        {
          "type": "video",
          "id": "abc123def45",
          "title": "Day 1: Starting Our Journey",
          "description": "Leaving home and hitting the road",
          "thumbnail": "https://img.youtube.com/vi/abc123def45/maxresdefault.jpg"
        },
        {
          "type": "video",
          "id": "xyz789ghi12",
          "title": "Day 3: Amazing Landscape",
          "description": "The views were incredible",
          "thumbnail": "https://img.youtube.com/vi/xyz789ghi12/maxresdefault.jpg"
        },
        {
          "type": "playlist",
          "id": "PLxxxxxxxxxxxxxxxxxxx",
          "title": "Full Road Trip Series",
          "description": "All the road trip videos in one place",
          "thumbnail": "https://img.youtube.com/vi/abc123def45/maxresdefault.jpg"
        }
      ]
    },
    {
      "id": "birthday-bash",
      "title": "Birthday Celebrations",
      "description": "Epic birthday moments",
      "items": [
        {
          "type": "video",
          "id": "birth123day45",
          "title": "The Surprise Party",
          "description": "We totally got them!",
          "thumbnail": "https://img.youtube.com/vi/birth123day45/maxresdefault.jpg"
        }
      ]
    }
  ]
}
```

## Video Privacy Settings

Your videos can be:
- **Unlisted**: Anyone with the link can view (recommended for timecapsule)
- **Public**: Anyone can find and view
- ❌ **Private**: Will NOT work - only you can view

## Thumbnail Tips

### Auto-generate from YouTube:
Replace `VIDEO_ID` with your actual video ID:
- Best quality: `https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg`
- High quality: `https://img.youtube.com/vi/VIDEO_ID/hqdefault.jpg`
- Medium: `https://img.youtube.com/vi/VIDEO_ID/mqdefault.jpg`

### Using custom images:
You can also use any image URL:
```json
"thumbnail": "https://your-image-host.com/custom-thumbnail.jpg"
```

## Testing Your Changes

1. Save `src/data/videos.json`
2. If dev server is running, it will auto-reload
3. If not, run: `npm run dev`
4. Visit `http://localhost:5173` to see your changes

## Common Issues

### Video not showing:
- ✅ Check video ID is correct
- ✅ Verify video is unlisted or public (not private)
- ✅ Ensure JSON syntax is valid (no missing commas, brackets)

### Thumbnail broken:
- Try different quality: maxresdefault → hqdefault → mqdefault
- Some videos may not have maxresdefault available

### JSON errors:
- Use a JSON validator: https://jsonlint.com/
- Check for missing commas between items
- Ensure all brackets and braces match

## Need Help?

1. Copy your entire `videos.json` content
2. Paste it into https://jsonlint.com/
3. Fix any errors it finds
4. Save and refresh your site

---

**Pro Tip:** Keep a backup of your `videos.json` file before making major changes!
