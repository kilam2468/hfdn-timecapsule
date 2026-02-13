# Fetch YouTube Playlist Videos

## 🚀 Quick Start (Easiest Method)

Simply run the script - it will automatically install dependencies if needed:

```bash
cd /home/devuser/projects/hfdn-timecapsule
python3 fetch_playlist_simple.py
```

That's it! The script will:
- ✅ Auto-install yt-dlp if needed (no API key required!)
- ✅ Fetch all videos from your playlist
- ✅ Update `src/data/videos.json` automatically
- ✅ Preserve your existing collections

## 📋 What Gets Added

The script creates/updates the "HFDN Collection" with:
1. The full playlist (first item)
2. All individual videos from the playlist

Each video includes:
- Video ID
- Title
- Description (truncated to 200 chars)
- Thumbnail URL

## 🔧 Alternative Method (With API Key)

If you prefer using YouTube Data API v3:

```bash
# Get API key from: https://console.developers.google.com/
export YOUTUBE_API_KEY='your-api-key-here'
python3 fetch_playlist.py
```

## ⚙️ Customizing

Edit the script to change:

```python
PLAYLIST_ID = 'PLyvkzFZG7NOKxu2SYECV9B92gWGXUtykB'  # Your playlist ID
COLLECTION_TITLE = 'HFDN Collection'                # Collection name
COLLECTION_DESCRIPTION = 'All our greatest moments' # Description
```

## 🔍 Finding Your Playlist ID

From URL: `https://www.youtube.com/playlist?list=PLyvkzFZG7NOKxu2SYECV9B92gWGXUtykB`

The playlist ID is: `PLyvkzFZG7NOKxu2SYECV9B92gWGXUtykB`

## 🐛 Troubleshooting

### "yt-dlp not found"
The script will auto-install it, but if that fails:
```bash
pip install yt-dlp
# or
pip3 install yt-dlp
```

### "No module named 'yt_dlp'"
```bash
python3 -m pip install --user yt-dlp
```

### Permission denied
```bash
chmod +x fetch_playlist_simple.py
./fetch_playlist_simple.py
```

### "Playlist is private"
Make sure your YouTube playlist is set to "Public" or "Unlisted" (not Private).

## 📝 Manual Alternative

If you prefer not to use scripts, see [VIDEO_GUIDE.md](VIDEO_GUIDE.md) for manual instructions.
