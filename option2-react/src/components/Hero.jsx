import { motion } from 'framer-motion'
import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>
          Hi, I'm <span className="gradient-text">Your Name</span>
        </h1>
        <p className="subtitle">Full-Stack Developer · UI/UX Enthusiast · Problem Solver</p>
        <motion.a 
          href="#projects" 
          className="btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View My Work
        </motion.a>
      </motion.div>
      <div className="hero-bg"></div>
    </section>
  )
}
