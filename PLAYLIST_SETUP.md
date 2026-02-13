# YouTube Playlist Setup Guide

## Quick Method: Using the Python Script

### 1. Get a YouTube API Key (Free)

1. Go to [Google Cloud Console](https://console.developers.google.com/)
2. Create a new project or select existing one
3. Click "Enable APIs and Services"
4. Search for "YouTube Data API v3" and enable it
5. Go to "Credentials" → "Create Credentials" → "API Key"
6. Copy your API key

### 2. Run the Script

```bash
# Method 1: Set environment variable
export YOUTUBE_API_KEY='your-api-key-here'
python3 fetch_playlist.py

# Method 2: The script will prompt you for the key
python3 fetch_playlist.py
```

### 3. Customize the Script (Optional)

Edit `fetch_playlist.py` to change:
- `PLAYLIST_ID`: Your YouTube playlist ID
- `COLLECTION_TITLE`: Title for your collection
- `COLLECTION_DESCRIPTION`: Description text

## What the Script Does

✅ Fetches all videos from your YouTube playlist
✅ Extracts video IDs, titles, and descriptions
✅ Adds the playlist itself as the first item
✅ Adds all individual videos below it
✅ Updates `src/data/videos.json` automatically
✅ Preserves your existing collections

## Manual Method (If You Don't Want to Use API)

If you prefer not to use the YouTube API:

1. Open your playlist in YouTube
2. Click each video to get its ID from the URL
3. Manually add to `src/data/videos.json`:

```json
{
  "type": "video",
  "id": "YOUR_VIDEO_ID",
  "title": "Video Title",
  "description": "Video description",
  "thumbnail": "https://img.youtube.com/vi/YOUR_VIDEO_ID/maxresdefault.jpg"
}
```

## Troubleshooting

### "Error fetching playlist"
- Check your API key is correct
- Ensure YouTube Data API v3 is enabled in Google Cloud Console
- Check playlist is public or unlisted (not private)

### "Quota exceeded"
- YouTube API has a daily quota (usually 10,000 units/day)
- Each request uses ~3 units, so you can fetch ~3,300 videos/day
- Wait 24 hours or create a new API key with a different project

### Script not finding videos.json
Make sure you run the script from the project root:
```bash
cd /home/devuser/projects/hfdn-timecapsule
python3 fetch_playlist.py
```
