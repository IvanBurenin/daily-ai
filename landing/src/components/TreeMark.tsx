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
        <linearGradient id="tree-mark-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--moss-bright)" stopOpacity="0.5" />
          <stop offset="1" stopColor="var(--moss)" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      <circle cx="280" cy="280" r="248" fill="var(--surface)" />
      <circle cx="280" cy="280" r="248" fill="none" stroke="var(--line)" strokeWidth="1.5" />

      <g clipPath="url(#tree-mark-circle)">
        <circle cx="430" cy="116" r="28" fill="var(--marigold)" opacity="0.55" />

        <path
          d="M56 442 C 164 398 392 396 506 442 L 506 528 L 56 528 Z"
          fill="url(#tree-mark-hill)"
        />
        <path
          d="M102 452 C 205 420 352 421 470 456 L 470 528 L 102 528 Z"
          fill="var(--moss-bright)"
          opacity="0.34"
        />
        <ellipse cx="280" cy="430" rx="126" ry="22" fill="var(--moss)" opacity="0.13" />

        <path
          d="M262 434 C 258 392 258 340 268 302 L 292 302 C 302 346 304 392 298 434 Z"
          fill="var(--trunk)"
          stroke="var(--trunk-line)"
          strokeWidth="3"
        />
        <path
          d="M274 330 C 246 312 224 290 206 260 M288 350 C 318 326 338 302 350 274"
          fill="none"
          stroke="var(--trunk-line)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M274 392 C 254 382 238 370 224 354 M290 392 C 310 382 326 368 338 352"
          fill="none"
          stroke="var(--trunk-line)"
          strokeWidth="7"
          strokeLinecap="round"
        />

        <path
          d="M158 246 C 142 188 178 142 230 138 C 238 92 300 72 346 98 C 396 72 458 104 462 156 C 508 176 512 238 470 268 C 454 314 396 330 350 312 C 310 338 246 328 216 300 C 182 294 162 274 158 246 Z"
          fill="var(--moss)"
        />
        <circle cx="224" cy="196" r="58" fill="var(--moss-bright)" opacity="0.95" />
        <circle cx="332" cy="168" r="68" fill="var(--leaf-light)" />
        <circle cx="392" cy="222" r="54" fill="var(--moss-bright)" />
        <circle cx="282" cy="238" r="62" fill="var(--moss-bright)" opacity="0.88" />
        <circle cx="352" cy="242" r="48" fill="var(--moss)" opacity="0.55" />
        <path
          d="M196 270 C 268 314 380 312 452 260 L 446 292 C 366 334 250 334 188 294 Z"
          fill="var(--moss-deep)"
          opacity="0.22"
        />
        <path
          d="M270 142 C 296 132 328 138 346 154"
          fill="none"
          stroke="var(--leaf-light)"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.75"
        />

        <g stroke="var(--moss)" strokeWidth="4" strokeLinecap="round">
          <path d="M204 438 C 202 414 206 398 214 384" fill="none" />
          <path d="M236 444 C 234 420 238 402 246 390" fill="none" />
          <path d="M338 440 C 336 418 340 402 348 390" fill="none" />
          <path d="M366 446 C 364 424 368 408 376 396" fill="none" />
        </g>
        <g fill="var(--surface)">
          <circle cx="214" cy="380" r="12" />
          <circle cx="198" cy="390" r="10" />
          <circle cx="230" cy="392" r="10" />
          <circle cx="246" cy="386" r="11" />
          <circle cx="232" cy="376" r="9" />
          <circle cx="348" cy="386" r="11" />
          <circle cx="334" cy="396" r="9" />
          <circle cx="362" cy="394" r="9" />
          <circle cx="376" cy="392" r="10" />
        </g>
        <g fill="var(--marigold)">
          <circle cx="214" cy="380" r="4" />
          <circle cx="246" cy="386" r="3.5" />
          <circle cx="348" cy="386" r="4" />
          <circle cx="376" cy="392" r="3.5" />
        </g>

        <path
          d="M112 150 C 100 138 102 118 116 108 C 128 120 128 138 118 150 Z"
          fill="var(--moss-bright)"
          opacity="0.7"
          transform="rotate(-18 116 130)"
        />
        <path
          d="M446 350 C 436 338 438 320 452 312 C 462 324 460 342 452 350 Z"
          fill="var(--moss-bright)"
          opacity="0.55"
          transform="rotate(20 446 332)"
        />
      </g>
    </svg>
  );
}
