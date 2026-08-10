export function SignatureMark() {
  return (
    <svg
      className="signature-mark"
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden
    >
      <rect
        x="88"
        y="16"
        width="104"
        height="204"
        rx="18"
        stroke="var(--blue-400)"
        strokeOpacity="0.45"
        strokeWidth="1.6"
      />
      <line x1="88" y1="44" x2="192" y2="44" stroke="var(--blue-400)" strokeOpacity="0.28" strokeWidth="1" />
      <line x1="88" y1="192" x2="192" y2="192" stroke="var(--blue-400)" strokeOpacity="0.28" strokeWidth="1" />
      <circle cx="140" cy="204" r="5" stroke="var(--blue-400)" strokeOpacity="0.4" strokeWidth="1.4" />

      <rect x="100" y="60" width="80" height="9" rx="4.5" fill="var(--blue-400)" opacity="0.16" />
      <rect x="100" y="78" width="54" height="9" rx="4.5" fill="var(--blue-400)" opacity="0.12" />

      <g strokeLinecap="round">
        <line x1="20" y1="176" x2="20" y2="132" stroke="var(--blue-300)" strokeWidth="6" opacity="0.35" />
        <line x1="42" y1="176" x2="42" y2="104" stroke="var(--blue-300)" strokeWidth="6" opacity="0.5" />
        <line x1="64" y1="176" x2="64" y2="146" stroke="var(--blue-300)" strokeWidth="6" opacity="0.35" />
      </g>

      <polyline
        points="16,150 42,100 64,142 96,66"
        stroke="var(--blue-400)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <circle cx="16" cy="150" r="3" fill="var(--blue-400)" opacity="0.7" />
      <circle cx="42" cy="100" r="3" fill="var(--blue-400)" opacity="0.7" />
      <circle cx="64" cy="142" r="3" fill="var(--blue-400)" opacity="0.7" />
      <circle cx="96" cy="66" r="4" fill="var(--blue-300)">
        <animate attributeName="opacity" values="1;0.35;1" dur="2.6s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}
