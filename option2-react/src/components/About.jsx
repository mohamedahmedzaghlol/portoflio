import { motion } from 'framer-motion'
import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2>About Me</h2>
        <div className="about-content">
          <div className="avatar">👨💻</div>
          <div className="about-text">
            <p>
              I'm a passionate full-stack developer with expertise in modern web technologies.
              I love creating beautiful, performant applications that solve real-world problems.
            </p>
            <p>
              My tech stack includes React, Node.js, TypeScript, and various cloud platforms.
              I'm always learning and exploring new technologies to stay ahead in this fast-paced field.
            </p>
            <div className="skills">
              {['React', 'Node.js', 'TypeScript', 'Python', 'AWS', 'Docker'].map(skill => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
