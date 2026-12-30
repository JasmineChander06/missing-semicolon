import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Interactive SVG + CSS brutalist collage for the Island landing page
export function IslandCollage() {
  const navigate = useNavigate();
  const [isOpening, setIsOpening] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleBuildingClick() {
    if (isOpening) return;
    setIsOpening(true);

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const delayMs = prefersReduced ? 40 : 460;

    timerRef.current = window.setTimeout(() => {
      navigate('/students');
    }, delayMs);
  }

  return (
    <section className="island-stage" aria-label="The Missing Semicolon Campus">
      {/* Animated sky layer: clouds, paper plane, and sleepy semicolon moon */}
      <div className="sky-layer" aria-hidden="true">
        {/* Sleepy Semicolon Moon */}
        <svg className="moon-svg" viewBox="0 0 140 140">
          <circle cx="76" cy="74" r="52" fill="#111111" />
          <circle
            cx="70"
            cy="68"
            r="52"
            fill="#FFF8E7"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Left sleepy eye */}
          <path
            d="M 42 58 Q 52 66 62 58"
            fill="none"
            stroke="#111111"
            strokeWidth="4"
            strokeLinecap="square"
          />
          {/* Right semicolon blinking eye */}
          <circle
            className="moon-eye-blink"
            cx="84"
            cy="55"
            r="6"
            fill="#111111"
          />
          <path
            d="M 86 68 Q 88 80 78 86"
            fill="none"
            stroke="#111111"
            strokeWidth="5"
            strokeLinecap="square"
          />
          {/* Sleepy Zzz */}
          <text
            x="104"
            y="34"
            fill="#B6FF3B"
            stroke="#111111"
            strokeWidth="2"
            fontFamily="var(--font-heading)"
            fontSize="16"
          >
            Z
          </text>
          <text
            x="118"
            y="22"
            fill="#FF3EA5"
            stroke="#111111"
            strokeWidth="2"
            fontFamily="var(--font-heading)"
            fontSize="13"
          >
            z
          </text>
        </svg>

        {/* Cloud 1 */}
        <svg className="cloud-one" viewBox="0 0 180 86">
          <path
            d="M 24 72 H 164 V 42 H 138 V 22 H 96 V 12 H 58 V 32 H 24 Z"
            fill="#111111"
          />
          <path
            d="M 16 66 H 156 V 36 H 130 V 16 H 88 V 6 H 50 V 26 H 16 Z"
            fill="#FFF8E7"
            stroke="#111111"
            strokeWidth="4"
          />
        </svg>

        {/* Cloud 2 */}
        <svg className="cloud-two" viewBox="0 0 160 76">
          <path
            d="M 20 64 H 146 V 36 H 118 V 18 H 66 V 30 H 20 Z"
            fill="#111111"
          />
          <path
            d="M 12 58 H 138 V 30 H 110 V 12 H 58 V 24 H 12 Z"
            fill="#FF3EA5"
            stroke="#111111"
            strokeWidth="4"
          />
        </svg>

        {/* Paper Plane */}
        <div className="plane-wrap">
          <svg viewBox="0 0 110 64">
            <line
              x1="0"
              y1="44"
              x2="34"
              y2="34"
              stroke="#B6FF3B"
              strokeWidth="4"
              strokeDasharray="6 6"
            />
            <polygon
              points="32,28 104,10 60,54 52,36"
              fill="#FFF8E7"
              stroke="#111111"
              strokeWidth="4"
              strokeLinejoin="miter"
            />
            <polygon
              points="52,36 104,10 66,42"
              fill="#B6FF3B"
              stroke="#111111"
              strokeWidth="3"
            />
          </svg>
        </div>
      </div>

      {/* Title & Tagline */}
      <div className="island-hero-text">
        <h1 className="island-title">Who&apos;s your missing piece?</h1>
        <p className="island-tagline">Find the one your team is missing.</p>
      </div>

      {/* Floating Sticky Notes */}
      <div className="sticky-notes-layer" aria-hidden="true">
        <div className="sticky-note sticky-note-lime">
          Missing ; on line 42!
        </div>
        <div className="sticky-note sticky-note-cream">
          git commit -m &quot;fixed it&quot;
        </div>
        <div className="sticky-note sticky-note-pink">
          Meet the builders inside -&gt;
        </div>
      </div>

      {/* Keyboard-Key Hills + Interactive IIIT KOTA Building */}
      <div className="island-ground">
        <svg
          className="hills-svg"
          viewBox="0 0 1000 180"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
        >
          {/* Left ESC Key Hill */}
          <rect
            x="-10"
            y="62"
            width="230"
            height="130"
            fill="#FF3EA5"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="10"
            y="46"
            width="190"
            height="58"
            fill="#FFF8E7"
            stroke="#111111"
            strokeWidth="4"
          />
          <text
            x="32"
            y="84"
            fill="#111111"
            fontFamily="var(--font-heading)"
            fontSize="24"
          >
            ESC
          </text>

          {/* Left-Mid TAB Key Hill */}
          <rect
            x="180"
            y="90"
            width="210"
            height="100"
            fill="#2F5BFF"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="198"
            y="74"
            width="174"
            height="46"
            fill="#B6FF3B"
            stroke="#111111"
            strokeWidth="4"
          />
          <text
            x="220"
            y="105"
            fill="#111111"
            fontFamily="var(--font-heading)"
            fontSize="20"
          >
            TAB
          </text>

          {/* Right-Mid Semicolon Key Hill */}
          <rect
            x="610"
            y="86"
            width="200"
            height="104"
            fill="#2F5BFF"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="628"
            y="70"
            width="164"
            height="46"
            fill="#FFF8E7"
            stroke="#111111"
            strokeWidth="4"
          />
          <text
            x="700"
            y="103"
            fill="#111111"
            fontFamily="var(--font-heading)"
            fontSize="26"
          >
            ;
          </text>

          {/* Right SHIFT Key Hill */}
          <rect
            x="775"
            y="58"
            width="240"
            height="134"
            fill="#FF3EA5"
            stroke="#111111"
            strokeWidth="4"
          />
          <rect
            x="795"
            y="42"
            width="200"
            height="56"
            fill="#B6FF3B"
            stroke="#111111"
            strokeWidth="4"
          />
          <text
            x="846"
            y="79"
            fill="#111111"
            fontFamily="var(--font-heading)"
            fontSize="22"
          >
            SHIFT
          </text>

          {/* Center SPACE / Campus Deck */}
          <rect
            x="335"
            y="112"
            width="330"
            height="80"
            fill="#B6FF3B"
            stroke="#111111"
            strokeWidth="4"
          />
        </svg>

        {/* Central Interactive Building Button */}
        <button
          type="button"
          className={isOpening ? 'building-btn is-opening' : 'building-btn'}
          onClick={handleBuildingClick}
          disabled={isOpening}
          aria-label="Enter IIIT KOTA building to view students"
        >
          <svg
            className="building-svg"
            viewBox="0 0 320 245"
            aria-hidden="true"
          >
            {/* Roof Pediment & Semicolon Clock */}
            <polygon
              points="40,56 160,12 280,56"
              fill="#FF3EA5"
              stroke="#111111"
              strokeWidth="4"
            />
            <circle
              cx="160"
              cy="38"
              r="14"
              fill="#FFF8E7"
              stroke="#111111"
              strokeWidth="4"
            />
            <text
              x="156"
              y="44"
              fill="#111111"
              fontFamily="var(--font-heading)"
              fontSize="16"
            >
              ;
            </text>

            {/* Main Building Body */}
            <rect
              x="34"
              y="56"
              width="252"
              height="168"
              fill="#FFF8E7"
              stroke="#111111"
              strokeWidth="4"
            />

            {/* IIIT KOTA Signboard */}
            <rect
              x="54"
              y="66"
              width="212"
              height="38"
              fill="#B6FF3B"
              stroke="#111111"
              strokeWidth="4"
            />
            <text
              x="160"
              y="93"
              textAnchor="middle"
              fill="#111111"
              fontFamily="var(--font-heading)"
              fontSize="24"
            >
              IIIT KOTA
            </text>

            {/* Left & Right Windows */}
            <rect
              x="54"
              y="120"
              width="46"
              height="40"
              fill="#2F5BFF"
              stroke="#111111"
              strokeWidth="4"
            />
            <rect
              x="54"
              y="172"
              width="46"
              height="36"
              fill="#FF3EA5"
              stroke="#111111"
              strokeWidth="4"
            />
            <rect
              x="220"
              y="120"
              width="46"
              height="40"
              fill="#2F5BFF"
              stroke="#111111"
              strokeWidth="4"
            />
            <rect
              x="220"
              y="172"
              width="46"
              height="36"
              fill="#FF3EA5"
              stroke="#111111"
              strokeWidth="4"
            />

            {/* Doorway Interior Glow */}
            <rect
              x="122"
              y="132"
              width="76"
              height="92"
              fill="#B6FF3B"
              stroke="#111111"
              strokeWidth="4"
            />
            <text
              x="160"
              y="182"
              textAnchor="middle"
              fill="#111111"
              fontFamily="var(--font-heading)"
              fontSize="16"
            >
              GO!
            </text>

            {/* Left Door */}
            <g className="building-door-left">
              <rect
                x="122"
                y="132"
                width="38"
                height="92"
                fill="#7B2CFF"
                stroke="#111111"
                strokeWidth="4"
              />
              <rect
                x="148"
                y="174"
                width="6"
                height="12"
                fill="#FFF8E7"
                stroke="#111111"
                strokeWidth="2"
              />
            </g>

            {/* Right Door */}
            <g className="building-door-right">
              <rect
                x="160"
                y="132"
                width="38"
                height="92"
                fill="#7B2CFF"
                stroke="#111111"
                strokeWidth="4"
              />
              <rect
                x="166"
                y="174"
                width="6"
                height="12"
                fill="#FFF8E7"
                stroke="#111111"
                strokeWidth="2"
              />
            </g>

            {/* Entrance Steps */}
            <rect
              x="108"
              y="224"
              width="104"
              height="10"
              fill="#FFF8E7"
              stroke="#111111"
              strokeWidth="4"
            />
            <rect
              x="96"
              y="234"
              width="128"
              height="10"
              fill="#FF3EA5"
              stroke="#111111"
              strokeWidth="4"
            />
          </svg>

          <span className="building-hint">
            {isOpening ? 'OPENING DOORS...' : 'ENTER IIIT KOTA ->'}
          </span>
        </button>
      </div>
    </section>
  );
}
