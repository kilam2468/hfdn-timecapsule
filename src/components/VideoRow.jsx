import { motion } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import VideoCard from './VideoCard'

const VideoRow = ({ collection, index }) => {
  const scrollRef = useRef(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const scroll = (direction) => {
    if (scrollRef.current) {
      const cardWidth = 320 // approximate card width + gap
      const scrollAmount = cardWidth * 2 // scroll 2 cards at a time
      const newScrollLeft = scrollRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount)
      scrollRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' })
      
      setTimeout(() => checkArrows(), 300)
    }
  }

  const checkArrows = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setShowLeftArrow(scrollLeft > 10)
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  useEffect(() => {
    checkArrows()
    const handleResize = () => checkArrows()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [collection.items])

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="mb-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-start justify-between mb-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{collection.title}</h2>
            <p className="text-gray-400 text-sm md:text-base">{collection.description}</p>
          </motion.div>

          {/* Navigation Buttons */}
          <div className="flex gap-2 ml-4">
            <button
              onClick={() => scroll('left')}
              disabled={!showLeftArrow}
              className={`p-3 rounded-full transition-all duration-300 ${
                showLeftArrow 
                  ? 'bg-white/10 hover:bg-white/20 text-white cursor-pointer' 
                  : 'bg-white/5 text-gray-600 cursor-not-allowed'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!showRightArrow}
              className={`p-3 rounded-full transition-all duration-300 ${
                showRightArrow 
                  ? 'bg-white/10 hover:bg-white/20 text-white cursor-pointer' 
                  : 'bg-white/5 text-gray-600 cursor-not-allowed'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable Container */}
        <div 
          ref={scrollRef}
          onScroll={checkArrows}
          className="overflow-x-scroll overflow-y-hidden scrollbar-hide scroll-smooth"
          style={{ 
            display: 'grid',
            gridAutoFlow: 'column',
            gridTemplateRows: 'repeat(2, minmax(0, 1fr))',
            gridAutoColumns: 'minmax(300px, 320px)',
            gap: '1rem',
            paddingBottom: '0.5rem',
            maxHeight: 'calc(2 * 280px + 1rem)' // 2 rows of ~280px height + gap
          }}
        >
          {collection.items.map((item, idx) => (
            <div key={item.id + idx} className="h-full min-h-0">
              <VideoCard item={item} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default VideoRow
