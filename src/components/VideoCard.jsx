import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const VideoCard = ({ item, index }) => {
  const isPlaylist = item.type === 'playlist'
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.2, delay: index * 0.02 }}
      className="group relative"
    >
      <Link to={`/watch/${item.type}/${item.id}`}>
        <div className="relative overflow-hidden rounded-lg aspect-video bg-netflix-gray">
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-gray-300 line-clamp-2">{item.description}</p>
            </div>
          </div>

          {/* Play icon */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center"
            >
              <svg className="w-8 h-8 text-netflix-dark ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </motion.div>
          </div>

          {/* Playlist badge */}
          {isPlaylist && (
            <div className="absolute top-2 right-2 bg-netflix-red/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4 6h2v12H4zm4-2h2v16H8zm4 4h2v8h-2zm4-2h2v12h-2z" />
              </svg>
              Playlist
            </div>
          )}
        </div>

        {/* Info below card (visible on non-hover) */}
        <div className="mt-2 group-hover:opacity-0 transition-opacity duration-300">
          <h3 className="font-semibold text-sm line-clamp-1">{item.title}</h3>
          <p className="text-xs text-gray-400 line-clamp-1">{item.description}</p>
        </div>
      </Link>
    </motion.div>
  )
}

export default VideoCard
