import { motion } from 'framer-motion'
import './Projects.css'

const projects = [
  {
    title: 'E-Commerce Platform',
    desc: 'Full-stack shopping app with Stripe integration and real-time inventory.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    link: 'https://github.com'
  },
  {
    title: 'AI Chat Application',
    desc: 'Real-time chat with AI-powered responses using OpenAI API.',
    tags: ['Next.js', 'OpenAI', 'WebSocket', 'Tailwind'],
    link: 'https://github.com'
  },
  {
    title: 'Task Management System',
    desc: 'Kanban-style board with drag-and-drop and team collaboration.',
    tags: ['Vue.js', 'Firebase', 'Vuex'],
    link: 'https://github.com'
  },
  {
    title: 'Weather Dashboard',
    desc: 'Beautiful weather app with 7-day forecast and location search.',
    tags: ['React', 'REST API', 'Chart.js'],
    link: 'https://github.com'
  }
]

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Featured Projects</h2>
      <div className="projects-grid">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            onClick={() => window.open(project.link, '_blank')}
          >
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <div className="tags">
              {project.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
