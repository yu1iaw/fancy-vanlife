const plugin = require('tailwindcss/plugin');
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],
  theme: {
    fontFamily: {
      'raleway_black': ['Raleway_900Black'],
      'raleway_bold': ['Raleway_700Bold'],
      'raleway_semi': ['Raleway_600SemiBold'],
      'raleway': ['Raleway_400Regular'],
      'raleway_medium': ['Raleway_500Medium'],
      'raleway_thin': ['Raleway_200ExtraLight']
    },
    extend: {},
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        '.activeLink': `underline text-[#161616] font-raleway_bold`,
      })
    })
  ],
}

