// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Colores originales
          primary: '#d980f9',    // Lila original
          secondary: '#5dd5f7',  // Celeste original
          
          // Colores de apoyo para contraste y legibilidad
          'primary-dark': '#702b8e',   // Violeta oscuro para botones hover o fondos fuertes
          'secondary-dark': '#0c7d9e', // Azul profundo para contrastar con el celeste
          
          // Color oscuro para textos (mejor que el negro puro)
          'dark': '#1e1b4b', // Índigo muy oscuro, casi negro, combina perfecto con el lila
          
          // Color de acento para llamados a la acción secundarios
          'accent': '#f59e0b', // Un ámbar/dorado para dar energía
          
          // Fondos suaves
          'light': '#f8fafc', // Un gris/azulado súper claro para fondos de secciones
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], 
      }
    },
  },
  plugins: [],
}