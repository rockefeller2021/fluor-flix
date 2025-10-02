/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    // ¡OJO! En Tailwind CSS v4+, todo lo que se define aquí extiende el tema por defecto.
    // No es necesario usar la clave 'extend'.
    colors: {
      'neon-green': '#39ff14',
      'electric-cyan': '#00ffff',
      'vibrant-fuchsia': '#ff007f',
      'off-white': 'rgba(255, 255, 255, 0.7)',
    },
    backgroundColor: {
      'deep-black': '#0a0a0a',
    },
    backdropBlur: {
      'xl': '24px',
    },
  },
  plugins: [],
}
