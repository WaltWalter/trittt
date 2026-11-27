import React from 'react';

interface KiwiLogoMarkProps {
  className?: string;
  withFeet?: boolean;
  color?: string;
}

/**
 * Authentic Trittt Kiwi bird silhouette derived directly from the app screenshot:
 * rounded dome back, arched crescent belly cutout, forward head crest,
 * long tapered downward-right beak, and optional stylized walking feet.
 */
export function KiwiLogoMark({
  className = 'w-7 h-7',
  withFeet = false,
  color = '#16B84D',
}: KiwiLogoMarkProps) {
  return (
    <svg
      viewBox={withFeet ? '0 0 120 112' : '0 0 120 96'}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Iconic crescent-belly Kiwi silhouette */}
      <path
        d="M57.5 18.5C47.5 11.2 32.5 12.2 21.5 22C10.8 31.5 7.5 46.8 11.8 60.2C15.8 72.8 27.6 83.2 42.2 84.8C48.8 85.5 54.4 84.4 55.6 82.6C56.4 81.4 55.2 79.4 53.8 76.2C50.4 68.4 50.2 58.4 55.4 50.8C60.8 43 70.6 39.2 79.6 42.4C85.2 44.4 90.4 50.2 95.8 57.6L107.6 73.4C108.8 75 111.1 74.1 110.5 72.1L98.6 42.8C97.8 40.9 97.6 38.8 97.8 36.6C98.4 25.4 90.2 15.6 78.6 13.8C70.6 12.5 63.2 14.6 57.5 18.5Z"
        fill={color}
      />
      {withFeet && (
        <g stroke={color} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M35 88L39 98H53" />
          <path d="M62 98H74L83 84" />
        </g>
      )}
    </svg>
  );
}

interface PaperDividerProps {
  from: 'dark' | 'mint' | 'light';
  to: 'dark' | 'mint' | 'light';
}

/**
 * Angular layered snow-capped mountain & forest ridge transition inspired by the Trittt app horizon.
 */
export function PaperDivider({ from, to }: PaperDividerProps) {
  const palette = {
    dark: '#0E2B14',
    mint: '#E7F1EA',
    light: '#F4F9F5',
  };

  const bgColor = palette[from];
  const frontFill = palette[to];
  const backRidgeFill = to === 'dark' ? '#75B872' : '#2C6C2F';
  const midRidgeFill = to === 'dark' ? '#2C6C2F' : '#65A864';

  return (
    <div
      className="relative w-full overflow-hidden leading-none"
      style={{ backgroundColor: bgColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block w-full h-11 sm:h-16"
      >
        {/* Distant sunlit mountain slope */}
        <path
          d="M0 54L240 20L490 50L780 14L1090 48L1310 24L1440 42V80H0V54Z"
          fill={backRidgeFill}
          fillOpacity="0.42"
        />
        {/* Mid forest ridge */}
        <path
          d="M0 60L190 36L410 62L690 30L980 58L1240 34L1440 52V80H0V60Z"
          fill={midRidgeFill}
          fillOpacity="0.62"
        />
        {/* Clean foreground horizon sheet */}
        <path
          d="M0 66L310 46L650 68L1040 44L1440 62V80H0V66Z"
          fill={frontFill}
        />
      </svg>
    </div>
  );
}

interface HowToStartIconProps {
  type: 'widget' | 'split-day' | 'nutrition' | 'measurements';
}

/**
 * Minimalist circular-ring & paper-cut style SVG icons matching the Trittt app's green ring visual system.
 */
export function HowToStartIcon({ type }: HowToStartIconProps) {
  return (
    <div className="w-14 h-14 rounded-full bg-[#E7F1EA] border-2 border-[#16B84D] flex items-center justify-center shrink-0 shadow-xs">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-7 h-7"
        aria-hidden="true"
      >
        {type === 'widget' && (
          <>
            <rect x="9" y="5" width="22" height="30" rx="4.5" fill="#1B4E23" />
            <rect x="11.5" y="8" width="17" height="24" rx="2.5" fill="#E7F1EA" />
            <rect x="7" y="13" width="26" height="11" rx="3" fill="#16B84D" />
            <rect x="10.5" y="16.5" width="9" height="2" rx="1" fill="#F4F9F5" />
            <rect x="10.5" y="20" width="14" height="1.5" rx="0.75" fill="#0E2B14" fillOpacity="0.55" />
            <circle cx="28" cy="18.5" r="2.5" fill="#F4F9F5" />
          </>
        )}

        {type === 'split-day' && (
          <>
            <path d="M5 27L16 14L25 22L35 12V27H5Z" fill="#75B872" />
            <path d="M12.5 18L16 14L19.5 17.2L17.5 18.6L16 17.5L14.2 18.8L12.5 18Z" fill="#E4E7E6" />
            <rect x="6" y="26" width="7" height="7" rx="1.8" fill="#1B4E23" />
            <rect x="16.5" y="23" width="7" height="10" rx="1.8" fill="#16B84D" />
            <rect x="27" y="19" width="7" height="14" rx="1.8" fill="#0E2B14" />
          </>
        )}

        {type === 'nutrition' && (
          <>
            <path d="M8 22H32C31.2 29.2 26.2 33 20 33C13.8 33 8.8 29.2 8 22Z" fill="#1B4E23" />
            <path d="M20 22C20 14.5 25.5 9.5 31.5 9.5C31.5 16.5 26.8 22 20 22Z" fill="#16B84D" />
            <path d="M20 22C20 16 15.5 11.5 10 11.5C10 17.5 14.4 22 20 22Z" fill="#75B872" />
            <rect x="7" y="20.5" width="26" height="2.6" rx="1.3" fill="#0E2B14" />
          </>
        )}

        {type === 'measurements' && (
          <>
            <circle cx="20" cy="20" r="13" stroke="#1B4E23" strokeWidth="2.5" strokeOpacity="0.22" />
            <path
              d="M20 7A13 13 0 1 1 8.8 26.5"
              stroke="#16B84D"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M14 23L18.5 18.5L22 21L27 15"
              stroke="#0E2B14"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
      </svg>
    </div>
  );
}

interface BlogLandscapeArtProps {
  variant: 'forest-path' | 'urban-rhythm' | 'offline-coast';
  title: string;
}

/**
 * Paper-cut landscape collage illustrations styled directly after the Trittt app's
 * pale mint sky, snow-capped mountains, tiny sky birds, emerald ridges, and Kiwi mark.
 */
export function BlogLandscapeArt({ variant, title }: BlogLandscapeArtProps) {
  const shadowId = `blog-trittt-shadow-${variant}`;
  const gradId = `blog-trittt-grad-${variant}`;

  return (
    <div
      className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden paper-cut-frame border border-[#1B4E23]/15 bg-[#E4F0E8]"
      role="img"
      aria-label={title}
    >
      <svg
        viewBox="0 0 640 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id={shadowId} x="-10%" y="-10%" width="125%" height="125%">
            <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#0E2B14" floodOpacity="0.24" />
          </filter>
          <linearGradient id={gradId} x1="320" y1="70" x2="320" y2="310" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#82C47C" />
            <stop offset="100%" stopColor="#3F8542" />
          </linearGradient>
        </defs>

        {variant === 'forest-path' && (
          <>
            {/* Pale mint sky matching Trittt app */}
            <rect width="640" height="400" fill="#E4F0E8" />
            {/* Two delicate sky birds */}
            <path d="M96 92C102 88 107 90 110 95C113 90 118 88 124 92" stroke="#142218" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M134 102C139 99 143 100 146 105C149 100 153 99 158 102" stroke="#142218" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Main snow-capped mountain */}
            <polygon points="320,66 40,290 600,290" fill={`url(#${gradId})`} />
            {/* Snow cap cutout */}
            <polygon points="320,66 254,118 286,108 316,126 350,104 388,120" fill="#DADCDD" />
            {/* Mid dark-green ridge with sharp pine peaks */}
            <path
              d="M0 240L110 176L146 205L162 174L174 202L188 184L204 218L360 226L486 196L640 228V310H0V240Z"
              fill="#2B6B2E"
              filter={`url(#${shadowId})`}
            />
            {/* Deep emerald horizon fade ground */}
            <rect y="300" width="640" height="100" fill="#13571A" />
            <rect y="330" width="640" height="70" fill="url(#horizonBlogFade1)" />
            <defs>
              <linearGradient id="horizonBlogFade1" x1="320" y1="300" x2="320" y2="400" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#13571A" />
                <stop offset="100%" stopColor="#468C4B" />
              </linearGradient>
            </defs>
            {/* Winding vibrant green footpath */}
            <path
              d="M276 400C294 360 338 342 344 300H372C368 344 338 366 332 400H276Z"
              fill="#16B84D"
            />
            {/* Foreground grass tufts */}
            <path d="M160 302L146 276L164 298L174 274L168 302Z" fill="#154D1A" />
            <path d="M472 302L458 272L478 298L490 278L482 302Z" fill="#154D1A" />
          </>
        )}

        {variant === 'urban-rhythm' && (
          <>
            {/* Pale mint sky */}
            <rect width="640" height="400" fill="#E4F0E8" />
            {/* Distant snow mountain behind quiet Nordic blocks */}
            <polygon points="460,72 220,270 640,270" fill="#8CC887" fillOpacity="0.6" />
            <polygon points="460,72 414,110 442,104 468,118 498,104" fill="#DADCDD" />
            {/* Geometric Nordic architectural blocks */}
            <g filter={`url(#${shadowId})`}>
              <rect x="64" y="176" width="84" height="136" rx="4" fill="#2C6C2F" />
              <rect x="136" y="140" width="96" height="172" rx="4" fill="#468B49" />
              <rect x="262" y="168" width="112" height="144" rx="4" fill="#2C6C2F" />
              <rect x="404" y="150" width="92" height="162" rx="4" fill="#1B4E23" />
            </g>
            {/* Minimalist pale windows */}
            <rect x="160" y="166" width="14" height="22" rx="2" fill="#E7F1EA" />
            <rect x="192" y="166" width="14" height="22" rx="2" fill="#16B84D" />
            <rect x="288" y="196" width="16" height="20" rx="2" fill="#E7F1EA" fillOpacity="0.8" />
            <rect x="430" y="176" width="16" height="22" rx="2" fill="#E7F1EA" fillOpacity="0.7" />
            {/* Foreground green horizon strip + circular ring metric motif */}
            <rect y="294" width="640" height="106" fill="#0F5515" />
            <circle cx="526" cy="240" r="38" fill="#E7F1EA" stroke="#16B84D" strokeWidth="7" filter={`url(#${shadowId})`} />
            <rect x="64" y="344" width="512" height="10" rx="5" fill="#1E6B24" />
            <rect x="64" y="344" width="320" height="10" rx="5" fill="#16B84D" />
            <circle cx="384" cy="349" r="9" fill="#F4F9F5" />
          </>
        )}

        {variant === 'offline-coast' && (
          <>
            {/* Pale mint sky */}
            <rect width="640" height="400" fill="#E4F0E8" />
            {/* Tiny birds */}
            <path d="M474 92C480 88 485 90 488 95C491 90 496 88 502 92" stroke="#142218" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M510 104C515 101 519 102 522 106C525 102 529 101 534 104" stroke="#142218" strokeWidth="1.9" strokeLinecap="round" fill="none" />
            {/* Layered sage-emerald mountain range */}
            <polygon points="220,76 -20,280 460,280" fill={`url(#${gradId})`} />
            <polygon points="220,76 168,120 198,112 224,126 258,108 274,122" fill="#DADCDD" />
            <path
              d="M0 248C140 206 290 244 450 218C535 204 590 214 640 228V312H0V248Z"
              fill="#2B6B2E"
              filter={`url(#${shadowId})`}
            />
            <rect y="302" width="640" height="98" fill="#13571A" />
            {/* Iconic Trittt Kiwi standing proudly on the horizon */}
            <g transform="translate(262 192) scale(1.12)" filter={`url(#${shadowId})`}>
              <path
                d="M57.5 18.5C47.5 11.2 32.5 12.2 21.5 22C10.8 31.5 7.5 46.8 11.8 60.2C15.8 72.8 27.6 83.2 42.2 84.8C48.8 85.5 54.4 84.4 55.6 82.6C56.4 81.4 55.2 79.4 53.8 76.2C50.4 68.4 50.2 58.4 55.4 50.8C60.8 43 70.6 39.2 79.6 42.4C85.2 44.4 90.4 50.2 95.8 57.6L107.6 73.4C108.8 75 111.1 74.1 110.5 72.1L98.6 42.8C97.8 40.9 97.6 38.8 97.8 36.6C98.4 25.4 90.2 15.6 78.6 13.8C70.6 12.5 63.2 14.6 57.5 18.5Z"
                fill="#16B84D"
              />
              <g stroke="#16B84D" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M35 88L39 98H53" />
                <path d="M62 98H74L83 84" />
              </g>
            </g>
            {/* Grass tufts */}
            <path d="M214 302L200 276L218 298L226 278L222 302Z" fill="#154D1A" />
            <path d="M424 302L410 278L428 298L438 274L432 302Z" fill="#154D1A" />
          </>
        )}
      </svg>
    </div>
  );
}

/**
 * Large artistic layered paper-cut collage SVG illustration of the exact Trittt Kiwi bird
 * set against the signature snow-capped mountain, tiny birds, dark ridge, and emerald fade ("Par Trittt").
 */
export function AboutKiwiCollage() {
  return (
    <div
      className="relative w-full max-w-lg mx-auto aspect-square rounded-3xl overflow-hidden paper-cut-frame border border-[#1B4E23]/15 bg-[#E4F0E8]"
      role="img"
      aria-label="Slāņota papīra kolāžas ilustrācija ar Trittt kivi putnu pie sniegotas kalnu grēdas"
    >
      <svg
        viewBox="0 0 520 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id="aboutMtnSlope" x1="260" y1="88" x2="260" y2="352" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#86C680" />
            <stop offset="100%" stopColor="#3B7F3E" />
          </linearGradient>
          <linearGradient id="aboutHorizonFade" x1="260" y1="350" x2="260" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0E5416" />
            <stop offset="45%" stopColor="#2E7A34" />
            <stop offset="85%" stopColor="#94C598" />
            <stop offset="100%" stopColor="#E4F0E8" />
          </linearGradient>
          <filter id="aboutKiwiShadow" x="-15%" y="-15%" width="135%" height="135%">
            <feDropShadow dx="3" dy="8" stdDeviation="6" floodColor="#0A2B0E" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Pale mint sky */}
        <rect width="520" height="520" fill="#E4F0E8" />

        {/* Two signature minimalist flying birds in upper left */}
        <path
          d="M66 112C74 107 80 110 84 117C88 110 94 107 102 112"
          stroke="#142218"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M108 124C115 120 120 122 123 128C126 122 131 120 138 124"
          stroke="#142218"
          strokeWidth="2.3"
          strokeLinecap="round"
          fill="none"
        />

        {/* Large geometric snow-capped mountain */}
        <polygon points="260,88 -20,352 540,352" fill="url(#aboutMtnSlope)" />
        {/* Jagged pale snow peak */}
        <polygon points="205,140 260,88 315,140 342,146 310,164 276,144 242,168 202,148 178,154" fill="#DADCDD" />

        {/* Mid dark-green ridge with pine peaks */}
        <path
          d="M0 282L84 218L118 248L130 212L142 246L154 222L172 264L322 270L408 242L520 264V352H0V282Z"
          fill="#2C6C2F"
        />

        {/* Signature dark-emerald to mint horizon fade below ground line */}
        <rect y="350" width="520" height="170" fill="url(#aboutHorizonFade)" />

        {/* Foreground dark grass tufts */}
        <path d="M138 352L116 314L142 346L156 310L150 352Z" fill="#17521B" />
        <path d="M398 352L376 318L406 346L416 312L414 352Z" fill="#17521B" />

        {/* Large Iconic Trittt Kiwi Bird Silhouette with Walking Feet */}
        <g transform="translate(116 146) scale(2.45)" filter="url(#aboutKiwiShadow)">
          <path
            d="M57.5 18.5C47.5 11.2 32.5 12.2 21.5 22C10.8 31.5 7.5 46.8 11.8 60.2C15.8 72.8 27.6 83.2 42.2 84.8C48.8 85.5 54.4 84.4 55.6 82.6C56.4 81.4 55.2 79.4 53.8 76.2C50.4 68.4 50.2 58.4 55.4 50.8C60.8 43 70.6 39.2 79.6 42.4C85.2 44.4 90.4 50.2 95.8 57.6L107.6 73.4C108.8 75 111.1 74.1 110.5 72.1L98.6 42.8C97.8 40.9 97.6 38.8 97.8 36.6C98.4 25.4 90.2 15.6 78.6 13.8C70.6 12.5 63.2 14.6 57.5 18.5Z"
            fill="#16B84D"
          />
          <g stroke="#16B84D" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M33 88L37 98H52" />
            <path d="M61 98H74L83 84" />
          </g>
        </g>

        {/* Quiet tagline centered in the emerald horizon glow */}
        <text
          x="260"
          y="428"
          textAnchor="middle"
          fill="#F4F9F5"
          fontFamily="Michroma, sans-serif"
          fontSize="24"
          letterSpacing="4"
        >
          EJAM.
        </text>
      </svg>
    </div>
  );
}

/**
 * Charming minimalist neo-naive paper-cut geometric illustration of a walking person ("Kontakti"),
 * harmonized with the Trittt app's pale mint sky, snow-capped mountain, and emerald greens.
 */
export function WalkingPersonCollage() {
  return (
    <div
      className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-3xl overflow-hidden paper-cut-frame border border-[#1B4E23]/15 bg-[#E4F0E8]"
      role="img"
      aria-label="Minimālistiska neo-naiva papīra kolāžas ilustrācija ar ejošu cilvēku pie kalnu takas"
    >
      <svg
        viewBox="0 0 420 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
      >
        <defs>
          <filter id="walker-trittt-shadow" x="-15%" y="-15%" width="135%" height="135%">
            <feDropShadow dx="3" dy="6" stdDeviation="5" floodColor="#0E2B14" floodOpacity="0.22" />
          </filter>
          <linearGradient id="walkerMtn" x1="210" y1="80" x2="210" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#85C67F" />
            <stop offset="100%" stopColor="#3F8542" />
          </linearGradient>
        </defs>

        {/* Pale mint sky */}
        <rect width="420" height="520" fill="#E4F0E8" />

        {/* Two subtle birds */}
        <path d="M58 92C64 88 69 90 72 95C75 90 80 88 86 92" stroke="#142218" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M92 104C97 101 101 102 104 106C107 102 111 101 116 104" stroke="#142218" strokeWidth="1.9" strokeLinecap="round" fill="none" />

        {/* Snow-capped distant mountain */}
        <polygon points="270,84 10,342 430,342" fill="url(#walkerMtn)" />
        <polygon points="270,84 222,132 250,122 276,138 308,118 324,134" fill="#DADCDD" />

        {/* Dark forest ridge with geometric pines */}
        <g filter="url(#walker-trittt-shadow)">
          <polygon points="74,198 38,342 110,342" fill="#2C6C2F" />
          <polygon points="354,186 314,342 394,342" fill="#2C6C2F" />
          <polygon points="316,232 288,342 344,342" fill="#1B4E23" />
        </g>

        {/* Foreground dark forest ground */}
        <path
          d="M0 368C135 344 275 356 420 374V520H0V368Z"
          fill="#0E3815"
          filter="url(#walker-trittt-shadow)"
        />

        {/* Curving vibrant Trittt green footpath */}
        <path
          d="M84 520C124 468 188 446 218 416C240 394 236 376 244 360L272 363C266 380 280 404 256 434C228 468 176 488 156 520H84Z"
          fill="#16B84D"
          filter="url(#walker-trittt-shadow)"
        />

        {/* Cast shadow under walking figure */}
        <ellipse cx="212" cy="404" rx="54" ry="10" fill="#071D0B" fillOpacity="0.45" />

        {/* Neo-Naive Geometric Walking Person */}
        <g filter="url(#walker-trittt-shadow)">
          {/* Back striding leg */}
          <path
            d="M196 296L158 388L142 384"
            stroke="#1B4E23"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M138 386H168C168 394 162 400 153 400H138V386Z" fill="#F4F9F5" />

          {/* Back arm */}
          <path d="M188 206L144 268" stroke="#15401C" strokeWidth="18" strokeLinecap="round" />

          {/* Front striding leg */}
          <path d="M222 296L254 388" stroke="#0E2B14" strokeWidth="22" strokeLinecap="round" />
          <path d="M242 386H278C278 395 271 402 260 402H242V386Z" fill="#16B84D" />

          {/* Geometric coat */}
          <path
            d="M182 184C184 168 198 158 214 158C230 158 242 170 246 186L262 308H164L182 184Z"
            fill="#1B4E23"
          />
          {/* Bright Trittt emerald scarf */}
          <path d="M190 162H234L224 202L188 196L190 162Z" fill="#16B84D" />
          <path d="M190 176L156 200L166 214L198 194L190 176Z" fill="#16B84D" />

          {/* Front arm */}
          <path d="M226 200L270 256" stroke="#2C6C2F" strokeWidth="18" strokeLinecap="round" />
          <circle cx="272" cy="259" r="8" fill="#F4F9F5" />

          {/* Head + cap */}
          <circle cx="216" cy="126" r="24" fill="#F4F9F5" />
          <path
            d="M190 120C192 104 205 94 222 96C236 98 244 108 246 118H258C258 122 254 124 248 124H190V120Z"
            fill="#0E2B14"
          />
        </g>

        {/* Quiet stepping dots */}
        <circle cx="116" cy="442" r="4" fill="#F4F9F5" fillOpacity="0.72" />
        <circle cx="144" cy="466" r="4" fill="#F4F9F5" fillOpacity="0.56" />
      </svg>
    </div>
  );
}
