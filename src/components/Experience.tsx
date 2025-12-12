'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiBriefcase, HiAcademicCap } from 'react-icons/hi'

const experiences = [
  {
    type: 'work',
    title: 'Senior Full Stack Developer',
    company: 'Tech Company',
    location: 'Remoto',
    period: '2022 - Presente',
    description: [
      'Lideré el desarrollo de una plataforma SaaS que incrementó la eficiencia operativa en un 40%.',
      'Implementé arquitectura de microservicios reduciendo el tiempo de respuesta en un 60%.',
      'Mentoría a equipo de 5 desarrolladores junior, mejorando sus habilidades técnicas.',
      'Colaboré con equipos de producto y diseño para definir requisitos técnicos.',
    ],
    technologies: ['React', 'Node.js', 'AWS', 'PostgreSQL', 'Docker'],
  },
  {
    type: 'work',
    title: 'Full Stack Developer',
    company: 'Startup Innovadora',
    location: 'Ciudad, País',
    period: '2020 - 2022',
    description: [
      'Desarrollé aplicaciones web responsive utilizando React y Next.js.',
      'Diseñé e implementé APIs RESTful con Node.js y Express.',
      'Optimicé rendimiento del frontend reduciendo tiempo de carga en 50%.',
      'Participé en sprints ágiles y revisiones de código.',
    ],
    technologies: ['React', 'Next.js', 'Express', 'MongoDB', 'Tailwind CSS'],
  },
  {
    type: 'work',
    title: 'Frontend Developer',
    company: 'Agencia Digital',
    location: 'Ciudad, País',
    period: '2018 - 2020',
    description: [
      'Creé interfaces de usuario atractivas y funcionales para clientes diversos.',
      'Implementé diseños responsive siguiendo principios de UI/UX.',
      'Colaboré con diseñadores para traducir mockups en código funcional.',
    ],
    technologies: ['JavaScript', 'React', 'CSS3', 'SASS', 'Git'],
  },
]

const education = [
  {
    type: 'education',
    title: 'Ingeniería en Sistemas',
    company: 'Universidad Nacional',
    period: '2014 - 2018',
    description: ['Especialización en desarrollo de software y bases de datos.'],
  },
  {
    type: 'education',
    title: 'Certificaciones',
    company: 'Plataformas Online',
    period: '2018 - Presente',
    description: [
      'AWS Certified Developer - Associate',
      'Meta Frontend Developer Professional Certificate',
      'MongoDB Certified Developer',
    ],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-20 md:py-32 bg-dark-200/50">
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
              <HiBriefcase className="text-3xl text-primary-400" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Experiencia & <span className="text-gradient">Educación</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Mi trayectoria profesional y formación académica
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Experience Timeline */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-semibold text-white mb-8 flex items-center">
                <HiBriefcase className="text-primary-400 mr-3" />
                Experiencia Laboral
              </h3>
              
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-700" />

                {experiences.map((exp, index) => (
                  <motion.div
                    key={`${exp.title}-${exp.company}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    className="relative pl-8 pb-10 last:pb-0"
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-0 top-0 w-2 h-2 bg-primary-500 rounded-full transform -translate-x-1/2" />
                    
                    <div className="glass rounded-lg p-6 ml-4">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div>
                          <h4 className="text-lg font-semibold text-white">
                            {exp.title}
                          </h4>
                          <p className="text-primary-400">{exp.company}</p>
                        </div>
                        <span className="text-gray-500 text-sm font-mono mt-2 md:mt-0">
                          {exp.period}
                        </span>
                      </div>
                      
                      <ul className="space-y-2 mb-4">
                        {exp.description.map((item, i) => (
                          <li key={i} className="text-gray-400 text-sm flex">
                            <span className="text-primary-400 mr-2">▹</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                      
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 text-xs font-mono text-primary-400 bg-primary-500/10 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-8 flex items-center">
                <HiAcademicCap className="text-primary-400 mr-3" />
                Educación
              </h3>

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="glass rounded-lg p-6"
                  >
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {edu.title}
                    </h4>
                    <p className="text-primary-400 text-sm mb-1">{edu.company}</p>
                    <p className="text-gray-500 text-sm font-mono mb-3">
                      {edu.period}
                    </p>
                    <ul className="space-y-1">
                      {edu.description.map((item, i) => (
                        <li key={i} className="text-gray-400 text-sm flex">
                          <span className="text-primary-400 mr-2">▹</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>

              {/* Download CV Button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mt-8"
              >
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-all duration-300"
                >
                  Descargar CV
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
