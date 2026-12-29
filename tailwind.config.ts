import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        'primary-foreground': '#ffffff',
        secondary: '#55807f',
        'secondary-foreground': '#ffffff',
        accent: '#dfff00',
        muted: '#ececea',
        'muted-foreground': '#00000099',
        background: '#ffffff',
        foreground: '#1b1b1c',
        border: '#ececea',
        input: '#ffffff',
        destructive: '#000000',
        'destructive-foreground': '#ffffff',
      },
    },
  },
  plugins: [],
}

export default config
