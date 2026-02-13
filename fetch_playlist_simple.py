#!/usr/bin/env python3
"""
Simple YouTube Playlist Fetcher using yt-dlp
No API key required!
"""

import json
import os
import subprocess
import sys

def check_ytdlp():
    """Check if yt-dlp is installed"""
    try:
        import yt_dlp
        return True
    except ImportError:
        return False

def install_ytdlp():
    """Install yt-dlp"""
    print("Installing yt-dlp...")
    try:
        subprocess.run([sys.executable, '-m', 'pip', 'install', 'yt-dlp'], check=True)
        return True
    except subprocess.CalledProcessError:
        print("Failed to install yt-dlp")
        return False

def fetch_playlist_with_ytdlp(playlist_url):
    """Fetch playlist videos using yt-dlp"""
    try:
        import yt_dlp
        
        ydl_opts = {
            'quiet': True,
            'extract_flat': True,
            'force_generic_extractor': False,
        }
        
        videos = []
        
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(playlist_url, download=False)
            
            if 'entries' in info:
                for entry in info['entries']:
                    if entry:
                        video_id = entry.get('id')
                        if video_id:
                            videos.append({
                                'type': 'video',
                                'id': video_id,
                                'title': entry.get('title', 'Untitled'),
                                'description': (entry.get('description', 'HFDN memory') or 'HFDN memory')[:200],
                                'thumbnail': f'https://img.youtube.com/vi/{video_id}/maxresdefault.jpg'
                            })
        
        return videos
    except Exception as e:
        print(f"Error fetching playlist: {e}")
        import traceback
        traceback.print_exc()
        return None

def update_videos_json(playlist_id, playlist_url, collection_title, collection_description):
    """Update videos.json with playlist videos"""
    json_path = 'src/data/videos.json'
    
    # Create directories if they don't exist
    os.makedirs(os.path.dirname(json_path), exist_ok=True)
    
    # Read current videos.json
    if os.path.exists(json_path):
        with open(json_path, 'r') as f:
            data = json.load(f)
    else:
        data = {'collections': []}
    
    # Fetch playlist videos
    print(f"Fetching videos from playlist...")
    videos = fetch_playlist_with_ytdlp(playlist_url)
    
    if not videos:
        print("Failed to fetch videos.")
        return False
    
    print(f"✅ Found {len(videos)} videos in playlist")
    
    # Create new collection
    new_collection = {
        'id': 'hfdn-collection',
        'title': collection_title,
        'description': collection_description,
        'items': [
            {
                'type': 'playlist',
                'id': playlist_id,
                'title': f'{collection_title} - Full Playlist',
                'description': 'Watch all videos in order',
                'thumbnail': videos[0]['thumbnail'] if videos else 'https://img.youtube.com/vi/default/maxresdefault.jpg'
            }
        ] + videos
    }
    
    # Find and replace or add collection
    found = False
    for i, collection in enumerate(data['collections']):
        if collection['id'] == 'hfdn-collection':
            data['collections'][i] = new_collection
            found = True
            print(f"📝 Updated existing 'hfdn-collection'")
            break
    
    if not found:
        data['collections'].insert(0, new_collection)
        print(f"✨ Created new 'hfdn-collection'")
    
    # Write updated JSON
    with open(json_path, 'w') as f:
        json.dump(data, f, indent=2)
    
    print(f"\n🎉 Successfully updated {json_path}")
    print(f"   Collection: '{collection_title}'")
    print(f"   Videos: {len(videos)} individual videos + 1 playlist")
    
    # Show first few videos
    print(f"\n📹 First 3 videos:")
    for i, video in enumerate(videos[:3], 1):
        print(f"   {i}. {video['title']}")
    
    if len(videos) > 3:
        print(f"   ... and {len(videos) - 3} more")
    
    return True

def main():
    """Main function"""
    # Make sure we're in the right directory
    script_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(script_dir)
    
    # Configuration
    PLAYLIST_ID = 'PLyvkzFZG7NOKxu2SYECV9B92gWGXUtykB'
    PLAYLIST_URL = f'https://www.youtube.com/playlist?list={PLAYLIST_ID}'
    COLLECTION_TITLE = 'HFDN Collection'
    COLLECTION_DESCRIPTION = 'All our greatest moments captured on video'
    
    print("=" * 60)
    print("HFDN Timecapsule - YouTube Playlist Fetcher")
    print("=" * 60)
    print(f"Playlist: {PLAYLIST_URL}\n")
    
    # Check and install yt-dlp if needed
    if not check_ytdlp():
        print("yt-dlp not found. Installing...")
        if not install_ytdlp():
            print("\n❌ Failed to install yt-dlp")
            print("Please install manually: pip install yt-dlp")
            return 1
    
    # Update videos.json
    success = update_videos_json(
        PLAYLIST_ID,
        PLAYLIST_URL,
        COLLECTION_TITLE,
        COLLECTION_DESCRIPTION
    )
    
    if success:
        print("\n✅ All done! Your videos.json has been updated.")
        print("🚀 Run 'npm run dev' to see the changes!")
        return 0
    else:
        print("\n❌ Something went wrong. Check the errors above.")
        return 1

if __name__ == '__main__':
    sys.exit(main())
