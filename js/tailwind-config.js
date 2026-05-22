tailwind.config = {
  theme: {
    extend: {
      animation: {
        marquee: 'marquee 35s linear infinite',
        'marquee-reverse': 'marquee-reverse 45s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        }
      },
      colors: {
        'brand-orange': '#f17513',
        'brand-navy': '#19316d',
        'brand-navy-light': '#1e3a8a',
        'brand-gray': '#f8fafc',
        primary: {
          50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c',
          500: '#f17513', 600: '#d8640f', 700: '#b3520d', 800: '#9a440b', 900: '#7c3a0d'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif']
      },
      lineHeight: {
        'none': '1.4',
        'tight': '1.5',
        'snug': '1.6',
        'relaxed': '1.8',
      }
    }
  }
};