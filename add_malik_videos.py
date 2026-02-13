#!/usr/bin/env python3
"""
Add individual YouTube videos to Malik's collection
"""

import json
import os
import sys

# Video URLs to add
VIDEO_URLS = [
    "https://www.youtube.com/watch?v=LkqTPFzcqro",
    "https://www.youtube.com/watch?v=oUfdihPlED4",
    "https://www.youtube.com/watch?v=LPdfaqI1MIc",
    "https://www.youtube.com/watch?v=FMD6UEFwrlo",
    "https://www.youtube.com/watch?v=vWQzvxHSef4",
    "https://www.youtube.com/watch?v=jtpaPPrsUq8",
    "https://www.youtube.com/watch?v=mXB3OSjX4eI",
    "https://www.youtube.com/watch?v=aD5-xdx21gk",
    "https://www.youtube.com/watch?v=Ee9TYDfDBQA",
    "https://www.youtube.com/watch?v=RptwQXqlsrA",
    "https://www.youtube.com/watch?v=nztb_akXAV0",
    "https://www.youtube.com/watch?v=1YVHVrs4CxY",
    "https://www.youtube.com/watch?v=JDHebFp-qyc",
    "https://www.youtube.com/watch?v=agxNAkGlGtA",
    "https://www.youtube.com/watch?v=r0zHFSurib8",
    "https://www.youtube.com/watch?v=ZRFd5w2d3Q8",
]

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
    import subprocess
    try:
        subprocess.run([sys.executable, '-m', 'pip', 'install', 'yt-dlp'], check=True)
        return True
    except subprocess.CalledProcessError:
        print("Failed to install yt-dlp")
        return False

def fetch_video_info(url):
    """Fetch video information using yt-dlp"""
    try:
        import yt_dlp
        
        ydl_opts = {
            'quiet': True,
            'no_warnings': True,
        }
        
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=False)
            
            video_id = info.get('id')
            title = info.get('title', 'Untitled')
            description = info.get('description', 'HFDN memory')
            
            # Truncate description
            if description and len(description) > 200:
                description = description[:200]
            
            return {
                'type': 'video',
                'id': video_id,
                'title': title,
                'description': description or 'HFDN memory',
                'thumbnail': f'https://img.youtube.com/vi/{video_id}/maxresdefault.jpg'
            }
    except Exception as e:
        print(f"Error fetching {url}: {e}")
        return None

def main():
    """Main function"""
    # Make sure we're in the right directory
    script_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(script_dir)
    
    print("=" * 60)
    print("Adding videos to Malik's Collection")
    print("=" * 60)
    
    # Check and install yt-dlp if needed
    if not check_ytdlp():
        print("yt-dlp not found. Installing...")
        if not install_ytdlp():
            print("\n❌ Failed to install yt-dlp")
            print("Please install manually: pip install yt-dlp")
            return 1
    
    # Fetch video information
    print(f"\nFetching info for {len(VIDEO_URLS)} videos...")
    videos = []
    
    for i, url in enumerate(VIDEO_URLS, 1):
        print(f"  [{i}/{len(VIDEO_URLS)}] Fetching: {url.split('v=')[1][:11]}...", end=' ')
        video_info = fetch_video_info(url)
        if video_info:
            videos.append(video_info)
            print(f"✓ {video_info['title']}")
        else:
            print("✗ Failed")
    
    if not videos:
        print("\n❌ No videos fetched successfully")
        return 1
    
    print(f"\n✅ Successfully fetched {len(videos)} videos")
    
    # Update videos.json
    json_path = 'src/data/videos.json'
    
    if not os.path.exists(json_path):
        print(f"❌ {json_path} not found!")
        return 1
    
    # Read current videos.json
    with open(json_path, 'r') as f:
        data = json.load(f)
    
    # Find malik-collection
    malik_collection = None
    malik_index = None
    
    for i, collection in enumerate(data['collections']):
        if collection['id'] == 'malik-collection':
            malik_collection = collection
            malik_index = i
            break
    
    if malik_collection is None:
        print("❌ malik-collection not found in videos.json")
        return 1
    
    # Add videos to malik-collection (append to existing items)
    original_count = len(malik_collection['items'])
    malik_collection['items'].extend(videos)
    data['collections'][malik_index] = malik_collection
    
    # Write updated JSON
    with open(json_path, 'w') as f:
        json.dump(data, f, indent=2)
    
    print(f"\n🎉 Successfully updated {json_path}")
    print(f"   Added {len(videos)} videos to Malik's Collection")
    print(f"   Total videos in collection: {len(malik_collection['items'])}")
    print(f"   (was {original_count}, now {len(malik_collection['items'])})")
    
    print("\n📹 Videos added:")
    for i, video in enumerate(videos, 1):
        print(f"   {i}. {video['title']}")
    
    print("\n✅ All done! Run 'npm run dev' to see the changes!")
    return 0

if __name__ == '__main__':
    sys.exit(main())
