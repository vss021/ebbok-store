const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Every colour is a CSS variable defined for both themes in src/index.css.
      colors: {
        background: token('background'),
        surface: token('surface'),
        raised: token('raised'),
        foreground: token('foreground'),
        muted: token('muted'),
        border: token('border'),
        control: token('control'),
        accent: { DEFAULT: token('accent'), strong: token('accent-strong'), ink: token('accent-ink') },
        link: token('link'),
        wood: { DEFAULT: token('wood'), edge: token('wood-edge') },
        success: token('success'),
        warning: token('warning'),
        info: token('info'),
        danger: token('danger'),
        cloth: { DEFAULT: 'var(--cloth)', foil: 'var(--foil)' },
      },
      fontFamily: {
        sans: ['"Alegreya Sans"', 'Candara', 'Optima', 'sans-serif'],
        serif: ['"Alegreya Variable"', 'Constantia', 'Georgia', 'serif'],
      },
      boxShadow: { cover: '0 1px 1px rgb(0 0 0 / 0.25), 6px 0 14px -6px rgb(0 0 0 / 0.35)' },
    },
  },
  plugins: [],
};
