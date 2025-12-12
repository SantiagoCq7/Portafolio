'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiCode, HiLightningBolt, HiPuzzle, HiSparkles } from 'react-icons/hi'

const highlights = [
  {
    icon: HiCode,
    title: 'Código Limpio',
    description: 'Escribo código legible, mantenible y siguiendo las mejores prácticas.',
  },
  {
    icon: HiLightningBolt,
    title: 'Alto Rendimiento',
    description: 'Optimizo cada aplicación para obtener la mejor experiencia de usuario.',
  },
  {
    icon: HiPuzzle,
    title: 'Soluciones Creativas',
    description: 'Encuentro soluciones innovadoras para problemas complejos.',
  },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-20 md:py-32">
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
              <HiSparkles className="text-3xl text-primary-400" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Sobre <span className="text-gradient">Mí</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Conoce un poco más sobre mi trayectoria y pasión por el desarrollo web
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image/Visual */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative order-2 md:order-1"
            >
              <div className="relative group">
                {/* Placeholder for profile image */}
                <div className="w-full aspect-square max-w-md mx-auto rounded-2xl overflow-hidden glass">
                  <div className="w-full h-full bg-gradient-to-br from-primary-500/20 to-primary-700/20 flex items-center justify-center">
                    <span className="text-8xl">👨‍💻</span>
                  </div>
                </div>
                {/* Decorative border */}
                <div className="absolute inset-0 border-2 border-primary-500 rounded-2xl transform translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
                {/* Floating badge */}
                <div className="absolute -bottom-4 -right-4 md:bottom-8 md:right-0 glass rounded-xl px-4 py-3">
                  <p className="text-primary-400 font-bold text-lg">+3 años</p>
                  <p className="text-gray-400 text-sm">de experiencia</p>
                </div>
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6 order-1 md:order-2"
            >
              <p className="text-gray-300 text-lg leading-relaxed">
                ¡Hola! Soy un desarrollador web apasionado por crear experiencias 
                digitales increíbles. Mi viaje en el desarrollo comenzó hace varios 
                años cuando decidí explorar cómo funcionaban las páginas web, y 
                desde entonces no he parado de aprender.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Actualmente me especializo en el desarrollo de aplicaciones web 
                modernas utilizando tecnologías como{' '}
                <span className="text-primary-400 font-semibold">React</span>,{' '}
                <span className="text-primary-400 font-semibold">Next.js</span>,{' '}
                <span className="text-primary-400 font-semibold">Node.js</span> y{' '}
                <span className="text-primary-400 font-semibold">TypeScript</span>. Me encanta 
                trabajar tanto en el frontend como en el backend, lo que me permite 
                tener una visión completa de los proyectos.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Cuando no estoy programando, me gusta mantenerme actualizado con 
                las últimas tendencias tecnológicas, contribuir a proyectos open 
                source y compartir conocimiento con la comunidad.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="#contact"
                  className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/25"
                >
                  Contáctame
                </a>
                <a
                  href="/cv.pdf"
                  target="_blank"
                  className="px-6 py-3 border border-gray-600 text-gray-300 hover:border-primary-500 hover:text-primary-400 rounded-lg font-medium transition-all duration-300"
                >
                  Descargar CV
                </a>
              </div>
            </motion.div>
          </div>

          {/* Highlights */}
          <div className="grid md:grid-cols-3 gap-6 mt-20">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="glass rounded-2xl p-8 text-center group hover:bg-white/10 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-500/10 mb-5 group-hover:bg-primary-500/20 transition-colors">
                  <item.icon className="text-2xl text-primary-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
