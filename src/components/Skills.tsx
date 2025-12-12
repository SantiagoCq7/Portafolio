'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiChip } from 'react-icons/hi'
import { 
  SiReact, 
  SiNextdotjs, 
  SiTypescript, 
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiGit,
  SiDocker,
  SiFigma,
  SiGraphql,
  SiRedis,
  SiHtml5,
  SiCss3,
  SiSass,
  SiFirebase,
  SiVercel,
  SiGithub,
  SiVite,
  SiPrisma
} from 'react-icons/si'

const technologies = [
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'Express', icon: SiExpress, color: '#ffffff' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Git', icon: SiGit, color: '#F05032' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
  { name: 'GraphQL', icon: SiGraphql, color: '#E10098' },
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS3', icon: SiCss3, color: '#1572B6' },
  { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
  { name: 'Vercel', icon: SiVercel, color: '#ffffff' },
  { name: 'GitHub', icon: SiGithub, color: '#ffffff' },
  { name: 'Vite', icon: SiVite, color: '#646CFF' },
  { name: 'Prisma', icon: SiPrisma, color: '#2D3748' },
]

// Duplicar array para efecto infinito
const duplicatedTech = [...technologies, ...technologies]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-20 md:py-32 bg-dark-200/50 overflow-hidden">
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
              <HiChip className="text-3xl text-primary-400" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Habilidades & <span className="text-gradient">Tecnologías</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Tecnologías y herramientas con las que trabajo para crear 
              aplicaciones web modernas y escalables.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Carousel Container */}
      <div className="relative">
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark-200 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark-200 to-transparent z-10 pointer-events-none" />

        {/* First Row - Left to Right */}
        <div className="mb-8">
          <motion.div
            className="flex gap-8"
            animate={{
              x: [0, -50 * technologies.length],
            }}
            transition={{
              x: {
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          >
            {duplicatedTech.map((tech, index) => (
              <motion.div
                key={`row1-${tech.name}-${index}`}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex-shrink-0 group"
              >
                <div className="w-24 h-24 md:w-28 md:h-28 glass rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300 group-hover:border-primary-500/50 group-hover:bg-white/10">
                  <tech.icon 
                    className="text-4xl md:text-5xl transition-colors duration-300"
                    style={{ color: tech.color }}
                  />
                  <span className="text-xs text-gray-400 group-hover:text-white transition-colors font-medium">
                    {tech.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Second Row - Right to Left */}
        <div>
          <motion.div
            className="flex gap-8"
            animate={{
              x: [-50 * technologies.length, 0],
            }}
            transition={{
              x: {
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          >
            {[...duplicatedTech].reverse().map((tech, index) => (
              <motion.div
                key={`row2-${tech.name}-${index}`}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex-shrink-0 group"
              >
                <div className="w-24 h-24 md:w-28 md:h-28 glass rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300 group-hover:border-primary-500/50 group-hover:bg-white/10">
                  <tech.icon 
                    className="text-4xl md:text-5xl transition-colors duration-300"
                    style={{ color: tech.color }}
                  />
                  <span className="text-xs text-gray-400 group-hover:text-white transition-colors font-medium">
                    {tech.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Additional Skills Tags */}
      <div className="container mx-auto px-6 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-gray-500 text-sm mb-4 uppercase tracking-wider">
            También tengo experiencia con
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['REST APIs', 'WebSockets', 'JWT', 'OAuth 2.0', 'CI/CD', 'Agile/Scrum', 'Unit Testing', 'SEO', 'Responsive Design', 'UI/UX'].map((skill) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 glass rounded-full text-sm text-gray-300 hover:text-primary-400 hover:border-primary-500/50 transition-all duration-300 cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
