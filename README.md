# 🚀 Portafolio Profesional

Un portafolio profesional moderno construido con **Next.js**, **React**, **Tailwind CSS** y **Node.js + Express**.

![Portfolio Preview](./public/preview.png)

## ✨ Características

- 🎨 Diseño moderno y profesional con tema oscuro
- 📱 Totalmente responsive (mobile-first)
- ⚡ Optimizado para rendimiento con Next.js
- 🎭 Animaciones suaves con Framer Motion
- 📧 Formulario de contacto funcional con backend Express
- 🔍 SEO optimizado
- 🌐 TypeScript para mejor calidad de código

## 🛠️ Tecnologías

### Frontend
- [Next.js 14](https://nextjs.org/) - Framework React
- [React 18](https://react.dev/) - Librería UI
- [TypeScript](https://www.typescriptlang.org/) - Tipado estático
- [Tailwind CSS](https://tailwindcss.com/) - Estilos
- [Framer Motion](https://www.framer.com/motion/) - Animaciones
- [React Icons](https://react-icons.github.io/react-icons/) - Iconos

### Backend
- [Node.js](https://nodejs.org/) - Runtime JavaScript
- [Express](https://expressjs.com/) - Framework web
- [Nodemailer](https://nodemailer.com/) - Envío de emails
- [CORS](https://github.com/expressjs/cors) - Cross-Origin Resource Sharing

## 📁 Estructura del Proyecto

```
portafolio/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       ├── Projects.tsx
│       ├── Experience.tsx
│       ├── Contact.tsx
│       └── Footer.tsx
├── server/
│   └── index.js
├── public/
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 18+ 
- npm o yarn

### Instalación

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env
   ```
   Edita el archivo `.env` con tus credenciales SMTP para el formulario de contacto.

3. **Ejecutar en modo desarrollo:**
   ```bash
   # Frontend y Backend juntos
   npm run dev:all
   
   # O por separado:
   npm run dev      # Frontend (puerto 3000)
   npm run server   # Backend (puerto 3001)
   ```

4. **Abrir en el navegador:**
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - API: [http://localhost:3001](http://localhost:3001)

## 📝 Personalización

### Información Personal

Edita los siguientes archivos para personalizar tu información:

1. **`src/components/Hero.tsx`** - Nombre, título y descripción
2. **`src/components/About.tsx`** - Biografía y tecnologías
3. **`src/components/Skills.tsx`** - Habilidades y niveles
4. **`src/components/Projects.tsx`** - Tus proyectos
5. **`src/components/Experience.tsx`** - Experiencia laboral y educación
6. **`src/components/Contact.tsx`** - Información de contacto
7. **`src/app/layout.tsx`** - Metadatos SEO

### Estilos

- Colores principales: `tailwind.config.js`
- Estilos globales: `src/app/globals.css`

### Imágenes

Coloca tus imágenes en la carpeta `public/`:
- `public/profile.jpg` - Tu foto de perfil
- `public/projects/` - Imágenes de proyectos
- `public/cv.pdf` - Tu CV descargable

## 📧 Configuración del Formulario de Contacto

Para que el formulario de contacto funcione en producción:

1. Obtén credenciales SMTP (Gmail, SendGrid, etc.)
2. Configura las variables en `.env`:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=tu-email@gmail.com
   SMTP_PASS=tu-contraseña-de-aplicacion
   CONTACT_EMAIL=tu-email@gmail.com
   ```

## 🏗️ Build para Producción

```bash
# Construir el frontend
npm run build

# Iniciar en producción
npm start
```

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue primero para discutir los cambios que te gustaría realizar.

---

⭐ Si este proyecto te ha sido útil, ¡considera darle una estrella!
