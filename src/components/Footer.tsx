'use client'

import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/tuusuario', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://linkedin.com/in/tuusuario', label: 'LinkedIn' },
    { icon: FaTwitter, href: 'https://twitter.com/tuusuario', label: 'Twitter' },
  ]

  const navLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Sobre Mí', href: '#about' },
    { name: 'Habilidades', href: '#skills' },
    { name: 'Proyectos', href: '#projects' },
    { name: 'Experiencia', href: '#experience' },
    { name: 'Contacto', href: '#contact' },
  ]

  return (
    <footer className="py-12 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#hero" className="text-2xl font-bold text-gradient">
            &lt;Dev /&gt;
          </a>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-gray-400 hover:text-primary-400 transition-colors"
              >
                <social.icon className="text-xl" />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-sm">
            Diseñado y desarrollado con{' '}
            <FaHeart className="inline text-red-500 mx-1" />
            por <span className="text-primary-400">Tu Nombre</span>
          </p>
          <p className="text-gray-600 text-xs mt-2">
            © {currentYear} Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
