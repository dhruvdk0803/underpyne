import type { Config } from "tailwindcss";

export default {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		colors: {
        'infra-black': '#0B1220',
        'structured-slate': '#1B2433',
        'console-bg': '#111827',
        'deep-plum': '#1A103D',
        'accent-core': '#2E2A8C',
        'accent-highlight': '#5B5FF6',
        'primary-text': '#E2E8F0',
        'muted-text': '#94A3B8',
        'border-divider': '#2C3647',
        'layer-bg': '#141C2A',
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  		},
  		borderRadius: {
        'lg': '16px',
        'md': '12px',
        'sm': '8px',
        'xl': '14px',
  		},
      backgroundImage: {
        'cta-gradient': 'linear-gradient(135deg, #2E2A8C, #5B5FF6)',
        'headline-gradient': 'linear-gradient(180deg, #E2E8F0 0%, #AEB7C6 100%)',
      },
      boxShadow: {
        'vertical': '0 20px 40px rgba(0,0,0,0.35)',
        'inner-light': 'inset 0 1px 0 rgba(255,255,255,0.03)',
      },
  		keyframes: {
  			'accordion-down': {
  				from: { height: '0' },
  				to: { height: 'var(--radix-accordion-content-height)' }
  			},
  			'accordion-up': {
  				from: { height: 'var(--radix-accordion-content-height)' },
  				to: { height: '0' }
  			},
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px 0px rgba(91, 95, 246, 0.2)' },
          '50%': { boxShadow: '0 0 30px 5px rgba(91, 95, 246, 0.3)' },
        },
        'drift': {
          'from': { transform: 'translateY(-150vh) translateX(-50%)' },
          'to': { transform: 'translateY(150vh) translateX(-50%)' },
        },
        'line-pulse': {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.8' },
        },
        'soft-pulse': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(0.95)' },
        },
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
        'pulse-glow': 'pulse-glow 6s ease-in-out infinite',
        'drift-slow': 'drift 20s linear infinite',
        'drift-fast': 'drift 15s linear infinite',
        'line-pulse-slow': 'line-pulse 4s ease-in-out infinite',
        'soft-pulse': 'soft-pulse 3s ease-in-out infinite',
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;