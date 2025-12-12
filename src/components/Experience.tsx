'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiAcademicCap, HiLightBulb, HiBookOpen, HiCode } from 'react-icons/hi'

const education = [
  {
    title: 'Ingeniería en Sistemas / Desarrollo de Software',
    institution: 'Tu Universidad',
    period: '2020 - Presente',
    description: 'Formación en desarrollo de software, bases de datos, algoritmos y estructuras de datos.',
    icon: HiAcademicCap,
  },
]

const courses = [
  {
    title: 'Desarrollo Web Full Stack',
    platform: 'Platzi / Udemy / Coursera',
    year: '2024',
    skills: ['React', 'Next.js', 'Node.js', 'MongoDB'],
  },
  {
    title: 'JavaScript Moderno',
    platform: 'Plataforma Online',
    year: '2024',
    skills: ['ES6+', 'TypeScript', 'APIs'],
  },
  {
    title: 'Diseño UI/UX',
    platform: 'Plataforma Online',
    year: '2023',
    skills: ['Figma', 'Tailwind CSS', 'Responsive Design'],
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
              <HiAcademicCap className="text-3xl text-primary-400" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Formación & <span className="text-gradient">Aprendizaje</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Mi camino de aprendizaje continuo en el desarrollo web
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Education & Courses */}
            <div className="space-y-8">
              {/* Education */}
              <div>
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                  <HiAcademicCap className="text-primary-400 mr-3" />
                  Educación
                </h3>
                
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    className="glass rounded-2xl p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                        <edu.icon className="text-2xl text-primary-400" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-1">
                          {edu.title}
                        </h4>
                        <p className="text-primary-400 text-sm">{edu.institution}</p>
                        <p className="text-gray-500 text-sm font-mono mb-2">{edu.period}</p>
                        <p className="text-gray-400 text-sm">{edu.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Courses */}
              <div>
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                  <HiBookOpen className="text-primary-400 mr-3" />
                  Cursos & Certificaciones
                </h3>
                
                <div className="space-y-4">
                  {courses.map((course, index) => (
                    <motion.div
                      key={course.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                      className="glass rounded-xl p-5 hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white font-medium">{course.title}</h4>
                        <span className="text-primary-400 text-sm font-mono">{course.year}</span>
                      </div>
                      <p className="text-gray-500 text-sm mb-3">{course.platform}</p>
                      <div className="flex flex-wrap gap-2">
                        {course.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-1 text-xs font-mono text-primary-400 bg-primary-500/10 rounded"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Interests & Goals */}
            <div className="space-y-8">
              {/* Areas of Interest */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                  <HiCode className="text-primary-400 mr-3" />
                  Áreas de Interés
                </h3>
                
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { name: 'Frontend', icon: '🎨' },
                    { name: 'Backend', icon: '⚙️' },
                    { name: 'React & Next.js', icon: '⚛️' },
                    { name: 'Node.js', icon: '🟢' },
                    { name: 'Bases de Datos', icon: '🗄️' },
                    { name: 'APIs REST', icon: '🔌' },
                    { name: 'TypeScript', icon: '📘' },
                    { name: 'Git & GitHub', icon: '🐙' },
                  ].map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                      className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                    >
                      <span>{item.icon}</span>
                      <span className="text-gray-300 text-sm">{item.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Goals / What I'm Looking For */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                  <HiLightBulb className="text-primary-400 mr-3" />
                  Lo que Busco
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-primary-400 mt-1">🚀</span>
                    <p className="text-gray-400">
                      <span className="text-white font-medium">Mi primera oportunidad</span> en desarrollo web donde pueda aplicar y expandir mis conocimientos.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-primary-400 mt-1">💡</span>
                    <p className="text-gray-400">
                      <span className="text-white font-medium">Aprender de profesionales</span> experimentados y colaborar en proyectos reales.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-primary-400 mt-1">🎯</span>
                    <p className="text-gray-400">
                      <span className="text-white font-medium">Crecer como desarrollador</span> Full Stack y aportar valor desde el primer día.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex gap-4"
              >
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium transition-all duration-300"
                >
                  Descargar CV
                </a>
                <a
                  href="#contact"
                  className="flex-1 text-center px-6 py-3 border border-gray-600 hover:border-primary-500 text-gray-300 hover:text-primary-400 rounded-xl font-medium transition-all duration-300"
                >
                  Contactar
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
