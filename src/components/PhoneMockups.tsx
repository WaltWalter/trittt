import React, { useState } from 'react';
import { History, User } from 'lucide-react';
import { KiwiLogoMark } from './PaperCutArt';
import { calculateUsNavyBodyFat } from '../utils/tritttLogic';

const REAL_APP_SCREENSHOT =
  '/assets/aistudio/Screenshot_20261127_111218_Trittt_c60bacab.jpg';
const WALK_CARD_IMAGE =
  '/src/assets/images/walk_card_trail_1795769815254.jpg';

/**
 * Shared floating white bottom navigation dock matching the real Trittt app screenshot:
 * History (left) | Elevated centered Kiwi button (middle) | Profile/Measurements (right).
 */
function TritttAppDock({ active }: { active: 'history' | 'steps' | 'profile' }) {
  return (
    <div className="relative flex items-center justify-center pt-2 pb-1">
      <div className="w-[88%] h-10 rounded-full bg-[#F7F9F8] border border-white shadow-[0_6px_16px_rgba(14,43,20,0.12)] flex items-center justify-between px-6">
        <span
          className={`flex items-center justify-center ${
            active === 'history' ? 'text-[#16B84D]' : 'text-[#87928A]'
          }`}
          aria-hidden="true"
        >
          <History className="w-4 h-4" />
        </span>

        {/* Spacer for centered elevated Kiwi button */}
        <span className="w-11" aria-hidden="true" />

        <span
          className={`flex items-center justify-center ${
            active === 'profile' ? 'text-[#16B84D]' : 'text-[#87928A]'
          }`}
          aria-hidden="true"
        >
          <User className="w-4 h-4" />
        </span>
      </div>

      {/* Elevated circular center button with iconic Trittt Kiwi */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#FBFDFB] flex items-center justify-center shadow-[0_4px_12px_rgba(14,43,20,0.14)] border-2 ${
          active === 'steps' ? 'border-[#8BD7A5]' : 'border-[#D5E3D9]'
        }`}
        aria-hidden="true"
      >
        <KiwiLogoMark
          className="w-7 h-7"
          color={active === 'steps' ? '#16B84D' : '#87928A'}
        />
      </div>
    </div>
  );
}

/**
 * Tilted smartphone mockup for Section 6 ("Aplikācija") showcasing the authentic Trittt app screenshot.
 */
export function TiltedAppPhone() {
  const [screenshotFailed, setScreenshotFailed] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[310px] py-4">
      {/* Subtle geometric mint-pine sheet behind tilted phone */}
      <div
        className="absolute inset-4 rounded-[38px] bg-[#1B4E23]/65 border border-[#8BD7A5]/25 translate-x-4 translate-y-4 rotate-2"
        aria-hidden="true"
      />

      {/* Sleek tilted Android frame */}
      <div className="relative rounded-[40px] bg-[#09180C] p-2.5 border-[3px] border-[#2C6C2F] phone-bezel transform -rotate-3 hover:rotate-0 transition-transform duration-300 ease-out">
        <div className="relative rounded-[30px] overflow-hidden bg-[#E4F0E8] aspect-[9/19.5]">
          {!screenshotFailed ? (
            <img
              src={REAL_APP_SCREENSHOT}
              alt="Trittt Android lietotnes galvenais ekrāns ar kivi putnu kalnu fonā, 9 235 soļiem un mērījumu apļiem"
              referrerPolicy="no-referrer"
              onError={() => setScreenshotFailed(true)}
              className="w-full h-full object-cover object-top block"
            />
          ) : (
            <TritttStepsScreenInner />
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Crisp coded replica of the real Trittt main counter screen (used in Screen 1 and fallback).
 */
function TritttStepsScreenInner() {
  return (
    <div className="w-full h-full flex flex-col justify-between bg-[#E4F0E8] text-[#142218] overflow-hidden">
      {/* Top Mountain + Kiwi + Emerald Horizon Fade */}
      <div className="relative">
        {/* Android Status Strip */}
        <div className="flex items-center justify-between px-4 pt-2.5 pb-1 text-[10px] font-medium text-[#445448] tabular-nums relative z-10">
          <span>11:12</span>
          <span>100%</span>
        </div>

        {/* Snow-capped mountain + birds + iconic Trittt Kiwi */}
        <svg
          viewBox="0 0 320 155"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block -mt-1"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="screenMtnSlope" x1="160" y1="18" x2="160" y2="155" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#85C67F" />
              <stop offset="100%" stopColor="#3B7F3E" />
            </linearGradient>
          </defs>
          <rect width="320" height="155" fill="#E4F0E8" />
          {/* Two tiny sky birds */}
          <path d="M36 30C40 27 44 29 46 33C48 29 52 27 56 30" stroke="#142218" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <path d="M56 36C59 34 62 35 64 38C66 35 69 34 72 36" stroke="#142218" strokeWidth="1.4" strokeLinecap="round" fill="none" />
          {/* Snow-capped mountain */}
          <polygon points="160,18 -10,155 330,155" fill="url(#screenMtnSlope)" />
          <polygon points="124,47 160,18 196,47 210,50 190,60 168,48 148,62 126,50" fill="#DADCDD" />
          {/* Mid dark ridge with pine peaks */}
          <path
            d="M0 116L48 80L68 96L76 76L84 95L92 82L104 106L196 110L248 92L320 108V155H0V116Z"
            fill="#2C6C2F"
          />
          {/* Grass tufts */}
          <path d="M74 155L62 136L76 151L82 135L80 155Z" fill="#154D1A" />
          <path d="M254 155L242 134L258 151L264 136L262 155Z" fill="#154D1A" />
          {/* Iconic Trittt Kiwi + walking feet */}
          <g transform="translate(88 48) scale(1.12)">
            <path
              d="M57.5 18.5C47.5 11.2 32.5 12.2 21.5 22C10.8 31.5 7.5 46.8 11.8 60.2C15.8 72.8 27.6 83.2 42.2 84.8C48.8 85.5 54.4 84.4 55.6 82.6C56.4 81.4 55.2 79.4 53.8 76.2C50.4 68.4 50.2 58.4 55.4 50.8C60.8 43 70.6 39.2 79.6 42.4C85.2 44.4 90.4 50.2 95.8 57.6L107.6 73.4C108.8 75 111.1 74.1 110.5 72.1L98.6 42.8C97.8 40.9 97.6 38.8 97.8 36.6C98.4 25.4 90.2 15.6 78.6 13.8C70.6 12.5 63.2 14.6 57.5 18.5Z"
              fill="#16B84D"
            />
            <g stroke="#16B84D" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M33 88L37 96H52" />
              <path d="M61 96H74L83 84" />
            </g>
          </g>
        </svg>

        {/* Emerald-to-mint horizon fade with crisp white step count */}
        <div className="trittt-horizon-fade pt-2.5 pb-7 text-center -mt-px">
          <div className="text-3xl font-normal tracking-tight text-[#F8FAF8] tabular-nums leading-none">
            9,235
          </div>
          <div className="mt-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#14531B]">
            SOĻI · 00:00 ATJAUNO
          </div>
        </div>
      </div>

      {/* Staggered 3 Vibrant Green Circular Metric Rings */}
      <div className="px-3 -mt-3">
        <div className="grid grid-cols-3 items-center gap-1.5 text-center">
          {/* Distance Ring */}
          <div className="flex flex-col items-center mt-5">
            <div className="w-[68px] h-[68px] rounded-full border-[3.5px] border-[#16B84D] bg-[#E4F0E8] flex flex-col items-center justify-center tabular-nums">
              <span className="text-[13px] font-medium text-[#142218] leading-none">6.95</span>
              <span className="text-[9px] text-[#28422F] mt-0.5">km</span>
            </div>
            <span className="mt-1.5 text-[9px] font-semibold tracking-wider text-[#1F6A2E]">
              ATTĀLUMS
            </span>
          </div>

          {/* Center Larger Elevated Time Ring */}
          <div className="flex flex-col items-center -mt-3">
            <div className="w-[82px] h-[82px] rounded-full border-[4px] border-[#16B84D] bg-[#E4F0E8] flex flex-col items-center justify-center tabular-nums">
              <span className="text-[18px] font-medium text-[#142218] leading-none">83</span>
              <span className="text-[10px] text-[#28422F] mt-0.5">min</span>
            </div>
            <span className="mt-1.5 text-[9px] font-semibold tracking-wider text-[#1F6A2E]">
              LAIKS
            </span>
          </div>

          {/* Goal Ring */}
          <div className="flex flex-col items-center mt-5">
            <div className="w-[68px] h-[68px] rounded-full border-[3.5px] border-[#16B84D] bg-[#E4F0E8] flex flex-col items-center justify-center tabular-nums">
              <span className="text-[13px] font-medium text-[#142218] leading-none">92%</span>
            </div>
            <span className="mt-1.5 text-[9px] font-semibold tracking-wider text-[#1F6A2E]">
              MĒRĶIS
            </span>
          </div>
        </div>
      </div>

      {/* Floating White 3-Icon Bottom Dock */}
      <div className="pb-3 pt-2">
        <TritttAppDock active="steps" />
      </div>
    </div>
  );
}

/**
 * 3 vertical smartphone mockup frames side-by-side for Section 7,
 * all unified in the exact real Trittt app UI design language.
 */
export function AppShowcasePhones() {
  const [selectedYear, setSelectedYear] = useState<'2024' | '2025' | '2026'>('2026');
  const [waistCm, setWaistCm] = useState(83);
  const [weightKg, setWeightKg] = useState(76.4);
  const [walkImgFailed, setWalkImgFailed] = useState(false);

  const yearlyData: Record<
    '2024' | '2025' | '2026',
    { total: string; avg: string; bars: number[] }
  > = {
    '2024': { total: '2 890 400', avg: '7 918', bars: [52, 61, 68, 74, 80, 72] },
    '2025': { total: '3 412 180', avg: '9 348', bars: [68, 74, 82, 88, 91, 86] },
    '2026': { total: '3 184 920', avg: '9 650', bars: [78, 84, 90, 95, 88, 92] },
  };

  const activeYear = yearlyData[selectedYear];
  const bodyFat = calculateUsNavyBodyFat({
    gender: 'male',
    heightCm: 180,
    waistCm,
    neckCm: 38,
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
      {/* SCREEN 1: Main step counter & home widget view (Matching Real Trittt App UI) */}
      <figure className="flex flex-col items-center">
        <div className="w-full max-w-[290px] rounded-[36px] bg-[#09180C] p-2.5 border-2 border-[#2C6C2F] phone-bezel flex-1 flex flex-col">
          <div className="rounded-[26px] overflow-hidden flex-1 flex flex-col bg-[#E4F0E8]">
            <TritttStepsScreenInner />
          </div>
        </div>
        <figcaption className="mt-5 text-center">
          <div className="font-michroma text-sm text-[#F4F9F5]">Soļu skaitītājs un logrīks</div>
          <p className="text-xs text-[#A7C4AE] mt-1 max-w-[260px]">
            Tīrs pasīvais skaitītājs ar kalnu horizontu, apļu mērījumiem un pusnakts atjaunošanu.
          </p>
        </figcaption>
      </figure>

      {/* SCREEN 2: Step history & shareable walk photo card (Unified Trittt Light Mint UI) */}
      <figure className="flex flex-col items-center">
        <div className="w-full max-w-[290px] rounded-[36px] bg-[#09180C] p-2.5 border-2 border-[#2C6C2F] phone-bezel flex-1 flex flex-col">
          <div className="rounded-[26px] overflow-hidden flex-1 flex flex-col justify-between bg-[#E4F0E8] text-[#142218]">
            <div>
              {/* Emerald Header Band matching Trittt Horizon */}
              <div className="bg-gradient-to-b from-[#13571A] via-[#266F2D] to-[#63A367] px-4 pt-3 pb-4 text-[#F8FAF8]">
                <div className="flex items-center justify-between text-[10px] text-[#E4F0E8]/85 tabular-nums mb-2">
                  <span>11:12</span>
                  <span>Vēsture</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xl font-semibold tabular-nums leading-tight">
                      {activeYear.total}
                    </div>
                    <div className="text-[10px] text-[#E4F0E8]/90 tabular-nums">
                      vid. {activeYear.avg} soļi/dienā
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 bg-[#0E3815]/55 p-0.5 rounded-full">
                    {(['2024', '2025', '2026'] as const).map((year) => (
                      <button
                        key={year}
                        type="button"
                        onClick={() => setSelectedYear(year)}
                        className={`px-2 py-0.5 text-[10px] rounded-full tabular-nums transition-colors ${
                          selectedYear === year
                            ? 'bg-[#F7F9F8] text-[#14531B] font-semibold'
                            : 'text-[#E4F0E8]/85 hover:text-white'
                        }`}
                      >
                        {year}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-3.5 space-y-3">
                {/* Clean white bar chart card */}
                <div className="rounded-2xl bg-[#F7F9F8] border border-white p-3 shadow-xs">
                  <div className="grid grid-cols-6 gap-2 items-end h-14">
                    {activeYear.bars.map((val, i) => (
                      <div key={i} className="h-full flex items-end">
                        <div
                          className="w-full rounded-t-md bg-[#16B84D] transition-all duration-200"
                          style={{ height: `${val}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shareable Walk Photo Card */}
                <div className="relative rounded-2xl overflow-hidden border-2 border-white shadow-sm aspect-[4/3.2] bg-[#1B4E23]">
                  {!walkImgFailed ? (
                    <img
                      src={WALK_CARD_IMAGE}
                      alt="Rīta meža pastaigas laipa foto kartītē"
                      referrerPolicy="no-referrer"
                      onError={() => setWalkImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#2C6C2F] to-[#0E2B14]" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E2B14]/90 via-[#0E2B14]/25 to-transparent p-3 flex flex-col justify-between text-[#F8FAF8]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <KiwiLogoMark className="w-4 h-4" />
                        <span className="font-michroma text-[9px] tracking-wider">TRITTT</span>
                      </div>
                      <span className="text-[10px] text-[#E4F0E8] tabular-nums">18.11.2026</span>
                    </div>
                    <div>
                      <div className="text-lg font-semibold tabular-nums leading-tight">
                        11 480 soļi
                      </div>
                      <div className="text-[10px] text-[#CBE2D0] tabular-nums">
                        8.5 km · Meža taka · Ejam.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pb-3 pt-1">
              <TritttAppDock active="history" />
            </div>
          </div>
        </div>
        <figcaption className="mt-5 text-center">
          <div className="font-michroma text-sm text-[#F4F9F5]">Vēsture un foto kartīte</div>
          <p className="text-xs text-[#A7C4AE] mt-1 max-w-[260px]">
            Vairāku gadu lokālais arhīvs un tīrs pastaigas foto pārklājums kopīgošanai.
          </p>
        </figcaption>
      </figure>

      {/* SCREEN 3: Weight & U.S. Navy body fat calculator (Unified Trittt Ring & Light Mint UI) */}
      <figure className="flex flex-col items-center">
        <div className="w-full max-w-[290px] rounded-[36px] bg-[#09180C] p-2.5 border-2 border-[#2C6C2F] phone-bezel flex-1 flex flex-col">
          <div className="rounded-[26px] overflow-hidden flex-1 flex flex-col justify-between bg-[#E4F0E8] text-[#142218]">
            <div>
              {/* Soft Emerald Horizon Top Strip */}
              <div className="bg-gradient-to-b from-[#13571A] via-[#2D7533] to-[#E4F0E8] px-4 pt-3 pb-4 text-center">
                <div className="flex items-center justify-between text-[10px] text-[#E4F0E8] tabular-nums mb-3">
                  <span>11:12</span>
                  <span>U.S. Navy · 180 cm</span>
                </div>

                {/* Signature Trittt Vibrant Green Ring for Body Fat % */}
                <div className="w-28 h-28 mx-auto rounded-full border-[4.5px] border-[#16B84D] bg-[#F4F9F5] shadow-sm flex flex-col items-center justify-center tabular-nums">
                  <span
                    className="text-2xl font-semibold text-[#142218] leading-none"
                    data-testid="phone-bodyfat-value"
                  >
                    {bodyFat.toFixed(1)}%
                  </span>
                  <span className="text-[9px] font-semibold tracking-wider text-[#1F6A2E] mt-1">
                    TAUKU %
                  </span>
                </div>
                <p className="mt-2 text-[10px] font-medium text-[#1F6A2E] tabular-nums">
                  Svars {weightKg.toFixed(1)} kg · −1.8% / 6 ned.
                </p>
              </div>

              {/* Interactive White Pill Cards for Measurements */}
              <div className="px-3.5 space-y-2.5 text-xs tabular-nums">
                <div className="flex items-center justify-between rounded-2xl bg-[#F7F9F8] border border-white px-3.5 py-2.5 shadow-xs">
                  <div>
                    <div className="text-[10px] text-[#4E6B55] font-medium">Viduklis</div>
                    <div className="font-semibold text-[#142218]">{waistCm} cm</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Samazināt vidukļa apkārtmēru"
                      onClick={() => setWaistCm((v) => Math.max(60, v - 1))}
                      className="w-7 h-7 rounded-full border border-[#16B84D] text-[#14531B] hover:bg-[#16B84D] hover:text-white font-bold transition-colors"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      aria-label="Palielināt vidukļa apkārtmēru"
                      onClick={() => setWaistCm((v) => Math.min(130, v + 1))}
                      className="w-7 h-7 rounded-full border border-[#16B84D] text-[#14531B] hover:bg-[#16B84D] hover:text-white font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-[#F7F9F8] border border-white px-3.5 py-2.5 shadow-xs">
                  <div>
                    <div className="text-[10px] text-[#4E6B55] font-medium">Svars</div>
                    <div className="font-semibold text-[#142218]">{weightKg.toFixed(1)} kg</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Samazināt svaru"
                      onClick={() =>
                        setWeightKg((v) => Math.max(45, Math.round((v - 0.5) * 10) / 10))
                      }
                      className="w-7 h-7 rounded-full border border-[#16B84D] text-[#14531B] hover:bg-[#16B84D] hover:text-white font-bold transition-colors"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      aria-label="Palielināt svaru"
                      onClick={() =>
                        setWeightKg((v) => Math.min(140, Math.round((v + 0.5) * 10) / 10))
                      }
                      className="w-7 h-7 rounded-full border border-[#16B84D] text-[#14531B] hover:bg-[#16B84D] hover:text-white font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="pb-3 pt-2">
              <TritttAppDock active="profile" />
            </div>
          </div>
        </div>
        <figcaption className="mt-5 text-center">
          <div className="font-michroma text-sm text-[#F4F9F5]">Svars un ķermeņa tauku %</div>
          <p className="text-xs text-[#A7C4AE] mt-1 max-w-[260px]">
            U.S. Navy antropometriskais kalkulators skaidrai progresa kontrolei.
          </p>
        </figcaption>
      </figure>
    </div>
  );
}
