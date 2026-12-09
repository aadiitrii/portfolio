export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { bg: 'var(--bg)', fg: 'var(--fg)', muted: 'var(--muted)', line: 'var(--line)', accent: 'var(--accent)', red: 'var(--red)', paper: 'var(--paper)' },
    fontFamily: { display: ['Anton', 'Impact', 'sans-serif'], serif: ['Instrument Serif', 'Georgia', 'serif'], hand: ['Caveat', 'cursive'], sans: ['Inter', 'system-ui', 'sans-serif'], mono: ['JetBrains Mono', 'ui-monospace', 'monospace'] },
    keyframes: { ticker: { to: { transform: 'translateX(-50%)' } } },
    animation: { ticker: 'ticker 40s linear infinite' } } },
}
