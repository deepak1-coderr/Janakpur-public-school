export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    boxShadow: { soft: '0 10px 40px -18px rgba(52,52,52,.28)', lift: '0 24px 50px -20px rgba(134,27,54,.35)' },
    colors: { maroon: '#861B36', charcoal: '#343434', warm: '#FAF9F6', mist: '#E8E7E5', ink: '#252525' },
    fontFamily: { serif: ['"Playfair Display"', 'Georgia', 'serif'], sans: ['Inter', 'system-ui', 'sans-serif'] },
  } },
}
