'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { HiExternalLink, HiCode, HiCollection } from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Plataforma de comercio electrónico completa con carrito de compras, pagos con Stripe, panel de administración y gestión de inventario.',
    image: '/projects/ecommerce.jpg',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/tuusuario/ecommerce',
    live: 'https://ecommerce-demo.vercel.app',
    featured: true,
  },
  {
    title: 'Task Management App',
    description: 'Aplicación de gestión de tareas con autenticación, colaboración en tiempo real, notificaciones y análisis de productividad.',
    image: '/projects/taskapp.jpg',
    tags: ['React', 'Node.js', 'Socket.io', 'PostgreSQL', 'Redux'],
    github: 'https://github.com/tuusuario/taskapp',
    live: 'https://taskapp-demo.vercel.app',
    featured: true,
  },
  {
    title: 'Social Media Dashboard',
    description: 'Dashboard para análisis de redes sociales con gráficos interactivos, métricas en tiempo real y reportes automatizados.',
    image: '/projects/dashboard.jpg',
    tags: ['React', 'D3.js', 'Express', 'Chart.js', 'Material UI'],
    github: 'https://github.com/tuusuario/dashboard',
    live: 'https://dashboard-demo.vercel.app',
    featured: true,
  },
  {
    title: 'Blog Personal',
    description: 'Blog con MDX, sistema de comentarios, búsqueda integrada y optimización SEO.',
    image: '/projects/blog.jpg',
    tags: ['Next.js', 'MDX', 'Tailwind CSS', 'Vercel'],
    github: 'https://github.com/tuusuario/blog',
    live: 'https://blog-demo.vercel.app',
    featured: false,
  },
  {
    title: 'API REST Microservicios',
    description: 'Arquitectura de microservicios con autenticación JWT, rate limiting y documentación Swagger.',
    image: '/projects/api.jpg',
    tags: ['Node.js', 'Express', 'Docker', 'Redis', 'Swagger'],
    github: 'https://github.com/tuusuario/microservices',
    live: '',
    featured: false,
  },
  {
    title: 'Chat Real-Time',
    description: 'Aplicación de chat en tiempo real con salas, mensajes privados y compartir archivos.',
    image: '/projects/chat.jpg',
    tags: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
    github: 'https://github.com/tuusuario/chat',
    live: 'https://chat-demo.vercel.app',
    featured: false,
  },
]

const filters = ['Todos', 'Frontend', 'Backend', 'Full Stack']

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeFilter, setActiveFilter] = useState('Todos')
  const [showAll, setShowAll] = useState(false)

  const displayedProjects = showAll ? projects : projects.filter(p => p.featured)

  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Title */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-500/10 mb-6"
            >
              <HiCollection className="text-3xl text-primary-400" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Proyectos <span className="text-gradient">Destacados</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Una selección de proyectos en los que he trabajado. Cada uno representa 
              diferentes desafíos y soluciones implementadas.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="glass rounded-xl overflow-hidden group hover:border-primary-500/50 transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-primary-500/20 to-primary-700/20 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <HiCode className="text-6xl text-primary-500/30" />
                  </div>
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-dark-300/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 glass rounded-full hover:bg-primary-500/20 transition-colors"
                        aria-label="Ver código en GitHub"
                      >
                        <FaGithub className="text-xl text-white" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 glass rounded-full hover:bg-primary-500/20 transition-colors"
                        aria-label="Ver demo en vivo"
                      >
                        <HiExternalLink className="text-xl text-white" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs font-mono text-primary-400 bg-primary-500/10 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Show More Button */}
          {projects.length > 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-center mt-12"
            >
              <button
                onClick={() => setShowAll(!showAll)}
                className="px-8 py-3 border border-primary-500 text-primary-400 rounded-lg font-medium hover:bg-primary-500/10 transition-all duration-300"
              >
                {showAll ? 'Mostrar Menos' : 'Ver Más Proyectos'}
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
