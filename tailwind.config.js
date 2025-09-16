/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      // --- ADD THIS SECTION ---
      // Here you can define the exact hex codes for your brand colors.
      // We will use these to create the gradients.
      colors: {
        'brand': {
          'primary': {
            'start': '#1a1827ff', // A deep purple
            'end': '#580982ff',   // A dark indigo
          },
          'secondary': {
            'start': '#232056ff', // A dark indigo
            'end': '#1f0e19ff',   // A deep purple
          },
          'neutral': {'start':'#232a38ff','end':'#217acdff'} // A very dark gray, almost black
        }
      }
      // --- END OF SECTION ---
    },
  },
  plugins: [],
}