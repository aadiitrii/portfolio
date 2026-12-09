export default function Torn({ flip = false, fill = 'var(--paper)' }) {
  const d = 'M0 0H1200V18L1176 8 1148 20 1110 6 1072 19 1030 5 990 18 948 7 904 20 862 6 820 19 776 8 730 20 690 6 646 18 600 7 556 20 512 6 470 19 424 8 380 20 336 6 290 18 246 7 204 20 160 6 118 19 74 8 30 18 0 10Z'
  return <svg aria-hidden="true" viewBox="0 0 1200 22" preserveAspectRatio="none" className={`block h-4 w-full sm:h-5 ${flip ? 'rotate-180' : ''}`}><path d={d} fill={fill} /></svg>
}
