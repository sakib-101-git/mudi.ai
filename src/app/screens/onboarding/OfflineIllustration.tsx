/** "Works without internet": a phone holding a little red khata, a cloud that syncs later. SVG shapes only. */
export function OfflineIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 200" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="140" cy="186" rx="110" ry="8" className="fill-ink/8" />
      {/* cloud, dashed = waiting to sync */}
      <path
        d="M186 64c-2-17 12-30 28-28 6-13 26-15 34-2 14-1 24 11 21 24 10 3 13 17 5 24H190c-11 0-15-14-4-18z"
        className="fill-teal/10 stroke-teal"
        strokeWidth="3"
        strokeDasharray="7 6"
        strokeLinejoin="round"
      />
      <path d="M200 104 c 4 18 -6 32 -26 40" className="fill-none stroke-teal" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
      <path d="M170 140 l 4 6 l 7 -4" className="fill-none stroke-teal" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* no-signal badge */}
      <g transform="translate(232 108)">
        <circle r="15" className="fill-paper stroke-ink" strokeWidth="2.5" />
        <path d="M-7 5v-2M-2 5v-6M3 5v-10" className="stroke-ink-soft" strokeWidth="3" strokeLinecap="round" />
        <path d="M-9 -9 L9 9" className="stroke-lal" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* phone */}
      <rect x="52" y="22" width="104" height="164" rx="18" className="fill-ink" />
      <rect x="60" y="34" width="88" height="142" rx="11" className="fill-paper" />
      <rect x="88" y="27" width="32" height="5" rx="2.5" className="fill-ink-soft" />
      {/* the khata on screen */}
      <rect x="70" y="46" width="68" height="84" rx="6" className="fill-lal" />
      <rect x="70" y="46" width="12" height="84" rx="4" className="fill-lal-deep" />
      <path d="M90 64h38M90 76h38M90 88h26" className="stroke-paper" strokeWidth="3.2" strokeLinecap="round" opacity=".9" />
      <circle cx="122" cy="110" r="9" className="fill-haldi stroke-lal-deep" strokeWidth="2" />
      <path d="M118 110l3 3 5-6" className="fill-none stroke-lal-deep" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* saved-on-phone tick */}
      <rect x="70" y="140" width="68" height="24" rx="12" className="fill-kochu" />
      <path d="M84 152l4 4 8-9" className="fill-none stroke-paper" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M102 152h26" className="stroke-paper" strokeWidth="3" strokeLinecap="round" opacity=".8" />
      {/* sparkles */}
      <path d="M30 60l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" className="fill-haldi" />
      <circle cx="40" cy="120" r="4" className="fill-teal" />
      <circle cx="176" cy="30" r="3.5" className="fill-lal" />
    </svg>
  )
}
