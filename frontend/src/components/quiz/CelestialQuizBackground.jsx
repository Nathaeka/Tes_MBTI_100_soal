import React from 'react';

function DiamondStar({ x, y, scale = 1, className = '' }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        <path
          d="M 0 -12 C 1.1 -2.2 2.2 -1.1 12 0 C 2.2 1.1 1.1 2.2 0 12 C -1.1 2.2 -2.2 1.1 -12 0 C -2.2 -1.1 -1.1 -2.2 0 -12 Z"
          transform={`scale(${scale})`}
          className="celestial-star-shape"
        />
      </g>
    </g>
  );
}

function StardustDot({ cx, cy, r = 1.6, className = '' }) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      className={`celestial-dot-shape ${className}`}
    />
  );
}

function CelestialQuizBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden celestial-backdrop"
    >
      {/* Subtle Ambient Radial Washes */}
      <div className="absolute inset-0 celestial-ambient-glow-1" />
      <div className="absolute inset-0 celestial-ambient-glow-2" />

      {/* Sweeping Elongated Planetary Orbits (Wide Celestial Plane) */}
      <svg
        className="absolute inset-0 w-full h-full celestial-orbit-sway"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Elongated Primary Orbit */}
        <ellipse
          cx="720"
          cy="455"
          rx="695"
          ry="388"
          transform="rotate(-11 720 455)"
          className="celestial-orbit-primary"
        />

        {/* Elongated Counter-Tilted Orbit (Dashed Hairline) */}
        <ellipse
          cx="738"
          cy="446"
          rx="745"
          ry="350"
          transform="rotate(14 738 446)"
          strokeDasharray="3 9"
          className="celestial-orbit-secondary-soft"
        />

        {/* Upper Asymmetric Sweeping Arc */}
        <path
          d="M 180 -40 C 440 125 995 145 1310 -30"
          className="celestial-orbit-primary-soft"
        />

        {/* Lower Asymmetric Sweeping Arc */}
        <path
          d="M 110 935 C 460 765 1010 748 1345 920"
          className="celestial-orbit-secondary"
        />

        {/* Tiny Orbital Satellite Nodes on Perimeter */}
        <circle
          cx="1192"
          cy="142"
          r="2.4"
          className="celestial-dot-shape celestial-dot-drift"
        />
        <circle
          cx="256"
          cy="762"
          r="2.2"
          className="celestial-dot-shape celestial-dot-drift-slow"
        />
      </svg>

      {/* Top-Left & Upper-Left Flowing Organic Fluid Layers */}
      <svg
        className="
          absolute top-0 left-0
          w-[78vw] sm:w-[58vw] md:w-[48vw] lg:w-[42vw] max-w-[680px] h-auto
          celestial-drift-tl
        "
        viewBox="0 0 640 560"
        fill="none"
      >
        <defs>
          <linearGradient id="celestialTlLayer1" x1="0%" y1="0%" x2="88%" y2="92%">
            <stop offset="0%" className="celestial-stop-1-start" />
            <stop offset="100%" className="celestial-stop-1-end" />
          </linearGradient>
          <linearGradient id="celestialTlLayer2" x1="0%" y1="0%" x2="95%" y2="85%">
            <stop offset="0%" className="celestial-stop-2-start" />
            <stop offset="100%" className="celestial-stop-2-end" />
          </linearGradient>
          <linearGradient id="celestialTlLayer3" x1="6%" y1="4%" x2="90%" y2="90%">
            <stop offset="0%" className="celestial-stop-3-start" />
            <stop offset="100%" className="celestial-stop-3-end" />
          </linearGradient>
          <linearGradient id="celestialTlLayer4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" className="celestial-stop-4-start" />
            <stop offset="100%" className="celestial-stop-4-end" />
          </linearGradient>
        </defs>

        {/* Back Deep Fluid Mass */}
        <path
          d="M -40 -40 L 560 -40 C 504 54 418 52 356 126 C 288 206 302 312 204 374 C 122 426 48 446 -40 518 Z"
          fill="url(#celestialTlLayer1)"
          className="celestial-layer-1"
        />

        {/* Mid Overlapping Fluid Crest */}
        <path
          d="M -40 -40 L 424 -40 C 392 64 298 78 248 164 C 194 256 138 264 62 344 C 24 384 -8 408 -40 434 Z"
          fill="url(#celestialTlLayer2)"
          className="celestial-layer-2"
        />

        {/* Front Fluid Ribbon */}
        <path
          d="M -40 -40 L 284 -40 C 266 48 196 76 156 144 C 118 208 58 230 -40 296 Z"
          fill="url(#celestialTlLayer3)"
          className="celestial-layer-3"
        />

        {/* Soft Translucent Side Fold */}
        <path
          d="M -40 32 C 56 42 108 118 76 196 C 48 266 12 310 -40 368 Z"
          fill="url(#celestialTlLayer4)"
          className="celestial-layer-4"
        />

        {/* Delicate Corner Circular Orbital Arc */}
        <circle
          cx="118"
          cy="118"
          r="152"
          className="celestial-orbit-primary-soft"
        />
        <path
          d="M 284 22 A 195 195 0 0 1 112 292"
          strokeLinecap="round"
          className="celestial-orbit-secondary"
        />

        {/* Asymmetric 4-Point Diamond Stars & Micro Dots */}
        <DiamondStar x={338} y={84} scale={0.95} className="celestial-star-twinkle" />
        <DiamondStar x={148} y={248} scale={0.62} className="celestial-star-twinkle-slow" />
        <StardustDot cx={246} cy={128} r={2} className="celestial-dot-drift" />
        <StardustDot cx={386} cy={156} r={1.3} className="celestial-dot-drift-slow" />
        <StardustDot cx={88} cy={312} r={1.8} />
        <StardustDot cx={216} cy={286} r={1.1} className="celestial-dot-drift" />
      </svg>

      {/* Top-Right & Upper-Right Flowing Organic Fluid Layers */}
      <svg
        className="
          absolute top-0 right-0
          w-[74vw] sm:w-[56vw] md:w-[46vw] lg:w-[40vw] max-w-[660px] h-auto
          celestial-drift-tr
        "
        viewBox="0 0 640 560"
        fill="none"
      >
        <defs>
          <linearGradient id="celestialTrLayer1" x1="100%" y1="0%" x2="15%" y2="88%">
            <stop offset="0%" className="celestial-stop-1-start" />
            <stop offset="100%" className="celestial-stop-1-end" />
          </linearGradient>
          <linearGradient id="celestialTrLayer2" x1="100%" y1="0%" x2="10%" y2="90%">
            <stop offset="0%" className="celestial-stop-2-start" />
            <stop offset="100%" className="celestial-stop-2-end" />
          </linearGradient>
          <linearGradient id="celestialTrLayer3" x1="92%" y1="4%" x2="12%" y2="85%">
            <stop offset="0%" className="celestial-stop-3-start" />
            <stop offset="100%" className="celestial-stop-3-end" />
          </linearGradient>
        </defs>

        {/* Back Wave */}
        <path
          d="M 680 -40 L 84 -40 C 154 58 242 46 308 122 C 378 202 366 312 454 378 C 524 430 606 452 680 512 Z"
          fill="url(#celestialTrLayer1)"
          className="celestial-layer-1"
        />

        {/* Mid Overlapping Fluid Lobe */}
        <path
          d="M 680 -40 L 204 -40 C 248 56 332 70 384 152 C 436 234 484 268 568 326 C 612 356 648 380 680 408 Z"
          fill="url(#celestialTrLayer2)"
          className="celestial-layer-2"
        />

        {/* Front Ribbon Fold */}
        <path
          d="M 680 -40 L 348 -40 C 370 50 434 86 476 154 C 516 218 584 248 680 308 Z"
          fill="url(#celestialTrLayer3)"
          className="celestial-layer-3"
        />

        {/* Circular Planetary Orbit Ring & Arc */}
        <circle
          cx="488"
          cy="146"
          r="118"
          className="celestial-orbit-primary"
        />
        <circle
          cx="488"
          cy="146"
          r="164"
          strokeDasharray="2 7"
          className="celestial-orbit-secondary-soft"
        />

        {/* Asymmetric 4-Point Diamond Stars & Micro Dots */}
        <DiamondStar x={294} y={136} scale={1.08} className="celestial-star-twinkle-alt" />
        <DiamondStar x={436} y={248} scale={0.72} className="celestial-star-twinkle" />
        <DiamondStar x={228} y={64} scale={0.5} className="celestial-star-twinkle-slow" />
        <StardustDot cx={366} cy={88} r={2.1} className="celestial-dot-drift-slow" />
        <StardustDot cx={322} cy={222} r={1.4} />
        <StardustDot cx={516} cy={292} r={1.7} className="celestial-dot-drift" />
        <StardustDot cx={562} cy={82} r={1.2} />
      </svg>

      {/* Mid-Flank Subtle Side Waves (Keeps Left & Right Margins Alive on Tall/Wide Screens) */}
      <svg
        className="
          hidden sm:block absolute top-[32%] left-0
          w-[24vw] md:w-[20vw] max-w-[300px] h-auto
          celestial-drift-bl
        "
        viewBox="0 0 280 380"
        fill="none"
      >
        <path
          d="M -30 24 C 52 54 114 118 96 196 C 78 272 28 318 -30 358 Z"
          className="celestial-layer-2-solid"
        />
        <StardustDot cx={128} cy={146} r={1.5} className="celestial-dot-drift" />
        <DiamondStar x={106} y={248} scale={0.55} className="celestial-star-twinkle-slow" />
      </svg>

      <svg
        className="
          hidden sm:block absolute top-[30%] right-0
          w-[24vw] md:w-[20vw] max-w-[300px] h-auto
          celestial-drift-tr
        "
        viewBox="0 0 280 380"
        fill="none"
      >
        <path
          d="M 310 34 C 228 66 176 132 192 212 C 208 286 254 328 310 364 Z"
          className="celestial-layer-2-solid-end"
        />
        <StardustDot cx={154} cy={196} r={1.6} className="celestial-dot-drift-slow" />
        <DiamondStar x={174} y={118} scale={0.58} className="celestial-star-twinkle" />
      </svg>

      {/* Bottom-Left Flowing Organic Fluid Layers */}
      <svg
        className="
          absolute bottom-0 left-0
          w-[76vw] sm:w-[58vw] md:w-[46vw] lg:w-[42vw] max-w-[660px] h-auto
          celestial-drift-bl
        "
        viewBox="0 0 640 540"
        fill="none"
      >
        <defs>
          <linearGradient id="celestialBlLayer1" x1="0%" y1="100%" x2="88%" y2="12%">
            <stop offset="0%" className="celestial-stop-1-start" />
            <stop offset="100%" className="celestial-stop-1-end" />
          </linearGradient>
          <linearGradient id="celestialBlLayer2" x1="0%" y1="100%" x2="90%" y2="20%">
            <stop offset="0%" className="celestial-stop-2-start" />
            <stop offset="100%" className="celestial-stop-2-end" />
          </linearGradient>
          <linearGradient id="celestialBlLayer3" x1="8%" y1="96%" x2="88%" y2="25%">
            <stop offset="0%" className="celestial-stop-3-start" />
            <stop offset="100%" className="celestial-stop-3-end" />
          </linearGradient>
        </defs>

        {/* Back Wave */}
        <path
          d="M -40 580 L -40 58 C 52 108 102 184 176 244 C 258 310 366 302 444 394 C 492 450 526 512 568 580 Z"
          fill="url(#celestialBlLayer1)"
          className="celestial-layer-1"
        />

        {/* Mid Overlapping Fluid Wave */}
        <path
          d="M -40 580 L -40 162 C 38 198 96 266 172 316 C 254 370 326 376 394 456 C 430 498 456 540 482 580 Z"
          fill="url(#celestialBlLayer2)"
          className="celestial-layer-2"
        />

        {/* Front Translucent Crest */}
        <path
          d="M -40 580 L -40 272 C 44 296 106 348 164 402 C 224 458 268 518 316 580 Z"
          fill="url(#celestialBlLayer3)"
          className="celestial-layer-3"
        />

        {/* Circular Planetary Orbit Arc */}
        <circle
          cx="176"
          cy="392"
          r="142"
          className="celestial-orbit-primary-soft"
        />
        <path
          d="M 48 214 A 226 226 0 0 1 352 468"
          strokeLinecap="round"
          className="celestial-orbit-secondary"
        />

        {/* Asymmetric 4-Point Diamond Stars & Micro Dots */}
        <DiamondStar x={252} y={272} scale={0.92} className="celestial-star-twinkle-slow" />
        <DiamondStar x={144} y={178} scale={0.56} className="celestial-star-twinkle" />
        <DiamondStar x={382} y={396} scale={0.68} className="celestial-star-twinkle-alt" />
        <StardustDot cx={312} cy={322} r={2} className="celestial-dot-drift" />
        <StardustDot cx={182} cy={246} r={1.3} />
        <StardustDot cx={92} cy={126} r={1.7} className="celestial-dot-drift-slow" />
      </svg>

      {/* Bottom-Right Flowing Organic Fluid Layers */}
      <svg
        className="
          absolute bottom-0 right-0
          w-[82vw] sm:w-[62vw] md:w-[50vw] lg:w-[46vw] max-w-[740px] h-auto
          celestial-drift-br
        "
        viewBox="0 0 680 560"
        fill="none"
      >
        <defs>
          <linearGradient id="celestialBrLayer1" x1="100%" y1="100%" x2="14%" y2="14%">
            <stop offset="0%" className="celestial-stop-1-start" />
            <stop offset="100%" className="celestial-stop-1-end" />
          </linearGradient>
          <linearGradient id="celestialBrLayer2" x1="100%" y1="100%" x2="16%" y2="20%">
            <stop offset="0%" className="celestial-stop-2-start" />
            <stop offset="100%" className="celestial-stop-2-end" />
          </linearGradient>
          <linearGradient id="celestialBrLayer3" x1="94%" y1="96%" x2="22%" y2="26%">
            <stop offset="0%" className="celestial-stop-3-start" />
            <stop offset="100%" className="celestial-stop-3-end" />
          </linearGradient>
          <linearGradient id="celestialBrLayer4" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" className="celestial-stop-4-start" />
            <stop offset="100%" className="celestial-stop-4-end" />
          </linearGradient>
        </defs>

        {/* Back Deep Fluid Mass */}
        <path
          d="M 720 600 L 720 52 C 618 106 574 184 494 248 C 402 322 282 316 196 408 C 136 472 104 534 62 600 Z"
          fill="url(#celestialBrLayer1)"
          className="celestial-layer-1"
        />

        {/* Mid Overlapping Fluid Crest */}
        <path
          d="M 720 600 L 720 148 C 626 196 566 264 484 322 C 394 386 322 394 244 478 C 206 520 182 560 160 600 Z"
          fill="url(#celestialBrLayer2)"
          className="celestial-layer-2"
        />

        {/* Front Translucent Fold */}
        <path
          d="M 720 600 L 720 264 C 632 302 558 356 496 416 C 436 474 394 536 346 600 Z"
          fill="url(#celestialBrLayer3)"
          className="celestial-layer-3"
        />

        {/* Whisper Corner Veil */}
        <path
          d="M 720 600 L 720 356 C 648 384 598 432 548 486 C 510 526 482 564 456 600 Z"
          fill="url(#celestialBrLayer4)"
          className="celestial-layer-4"
        />

        {/* Circular Orbital Ring */}
        <path
          d="M 332 496 A 212 212 0 0 1 612 218"
          strokeLinecap="round"
          className="celestial-orbit-primary"
        />

        {/* Asymmetric 4-Point Diamond Stars & Micro Dots */}
        <DiamondStar x={436} y={292} scale={1.15} className="celestial-star-twinkle" />
        <DiamondStar x={294} y={388} scale={0.74} className="celestial-star-twinkle-alt" />
        <DiamondStar x={538} y={168} scale={0.58} className="celestial-star-twinkle-slow" />
        <StardustDot cx={372} cy={334} r={2.2} className="celestial-dot-drift-slow" />
        <StardustDot cx={482} cy={236} r={1.5} className="celestial-dot-drift" />
        <StardustDot cx={236} cy={446} r={1.6} />
        <StardustDot cx={574} cy={272} r={1.2} />
      </svg>
    </div>
  );
}

export default React.memo(CelestialQuizBackground);
