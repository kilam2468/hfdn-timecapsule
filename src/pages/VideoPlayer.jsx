import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import videosData from '../data/videos.json'

const VideoPlayer = () => {
  const { type, id } = useParams()
  const navigate = useNavigate()
  const [videoInfo, setVideoInfo] = useState(null)

  useEffect(() => {
    // Find the video/playlist in the data
    let found = null
    for (const collection of videosData.collections) {
      found = collection.items.find(item => item.id === id && item.type === type)
      if (found) break
    }
    setVideoInfo(found)
  }, [id, type])

  const embedUrl = type === 'playlist'
    ? `https://www.youtube.com/embed/videoseries?list=${id}&vq=hd2160&hd=1&rel=0&modestbranding=1`
    : `https://www.youtube.com/embed/${id}?vq=hd2160&hd=1&autoplay=0&rel=0&modestbranding=1`

  return (
    <div className="min-h-screen pt-16 bg-netflix-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="mb-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
        >
          <svg className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </motion.button>

        {/* Video Player */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
            <iframe
              src={embedUrl}
              title={videoInfo?.title || 'Video Player'}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </motion.div>

        {/* Video Info */}
        {videoInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="glass-effect rounded-lg p-6"
          >
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-2">{videoInfo.title}</h1>
                <p className="text-gray-300 text-base md:text-lg">{videoInfo.description}</p>
              </div>
              {type === 'playlist' && (
                <div className="bg-netflix-red/20 border border-netflix-red/50 px-4 py-2 rounded-full text-sm font-semibold">
                  Playlist
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Related Videos Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold mb-6">More Memories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {videosData.collections[0]?.items.slice(0, 4).map((item, index) => (
              <motion.div
                key={item.id + index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                onClick={() => navigate(`/watch/${item.type}/${item.id}`)}
                className="cursor-pointer group"
              >
                <div className="relative aspect-video rounded-lg overflow-hidden bg-netflix-gray">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <svg className="w-12 h-12" fill="white" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <h3 className="mt-2 text-sm font-semibold line-clamp-2">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default VideoPlayer
