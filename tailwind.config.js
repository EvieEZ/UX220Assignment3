// Tailwind CDN theme: follows the visitor's OS/browser light or dark preference.
tailwind.config = {
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        ink: '#171719',
        panel: '#252528',
        lilac: '#d9a5f4',
        lavender: '#ead8f7',
        muted: '#aaa4b2',
        paper: '#fbf8fd',
        plum: '#74458d'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace']
      },
      boxShadow: { soft: '0 18px 50px rgba(25, 10, 35, .12)' }
    }
  }
};
