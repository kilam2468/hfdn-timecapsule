import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import VideoRow from '../components/VideoRow'
import videosData from '../data/videos.json'

const Home = () => {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      
      <div id="collections" className="py-16 space-y-16">
        {videosData.collections.map((collection, index) => (
          <VideoRow key={collection.id} collection={collection} index={index} />
        ))}
      </div>

      {/* About Section */}
      <motion.section
        id="about"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-24 bg-gradient-to-b from-transparent to-netflix-black"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
           <span className="gradient-text">HFDN</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed"
          >
            Harvard for Dumb Niggas
          </motion.p>

        </div>
      </motion.section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400 text-sm">
            <p>© 2026 HFDN Timecapsule.</p>
            <p className="mt-2">hfdn.dev</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
