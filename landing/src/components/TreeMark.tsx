export function TreeMark({ label }: { label: string }) {
  return (
    <svg
      className="tree-mark"
      viewBox="0 0 560 560"
      role="img"
      aria-label={label}
    >
      <defs>
        <clipPath id="tree-mark-circle">
          <circle cx="280" cy="280" r="248" />
        </clipPath>
      </defs>

      <circle cx="280" cy="280" r="248" fill="var(--surface)" />
      <circle
        cx="280"
        cy="280"
        r="248"
        fill="none"
        stroke="var(--line)"
        strokeWidth="1.5"
      />

      <g clipPath="url(#tree-mark-circle)">
        <circle cx="428" cy="122" r="26" fill="var(--marigold)" opacity="0.55" />

        <ellipse
          cx="280"
          cy="438"
          rx="178"
          ry="56"
          fill="var(--moss-bright)"
          opacity="0.32"
        />
        <ellipse cx="280" cy="446" rx="118" ry="28" fill="var(--moss)" opacity="0.16" />

        <rect x="264" y="316" width="32" height="130" rx="15" fill="var(--trunk)" />
        <rect
          x="274"
          y="316"
          width="12"
          height="130"
          rx="6"
          fill="var(--trunk-line)"
          opacity="0.35"
        />

        <circle cx="198" cy="272" r="72" fill="var(--moss)" />
        <circle cx="362" cy="272" r="72" fill="var(--moss)" />
        <circle cx="280" cy="224" r="114" fill="var(--moss-bright)" />

        <circle cx="246" cy="192" r="32" fill="var(--leaf-light)" opacity="0.7" />
        <circle cx="320" cy="218" r="20" fill="var(--leaf-light)" opacity="0.45" />

        <ellipse
          cx="162"
          cy="372"
          rx="9"
          ry="19"
          fill="var(--moss)"
          transform="rotate(-35 162 372)"
        />
        <ellipse
          cx="398"
          cy="372"
          rx="9"
          ry="19"
          fill="var(--moss)"
          transform="rotate(35 398 372)"
        />
      </g>
    </svg>
  );
}
