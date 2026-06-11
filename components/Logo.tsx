import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'watermark';
  color?: string; // custom color override
}

const Logo: React.FC<LogoProps> = ({ className = 'w-48 h-48', variant = 'full', color }) => {
  // Deep signature colors
  const primaryPink = color || '#D81B60';
  const secondaryGold = '#DAA520';
  const textCharcoal = '#2D2D2D';

  if (variant === 'icon') {
    return (
      <svg
        viewBox="0 0 100 100"
        className={`${className} overflow-visible`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background circle of original logo favicon */}
        <circle cx="50" cy="50" r="46" fill={primaryPink} />
        {/* Chef Hat in original white */}
        <path
          d="M50 22C42 22 40 28 40 32C36 32 35 36 38 40C38 43 42 45 45 45 C45 48 47 50 50 50 C53 50 55 48 55 45 C58 45 62 43 62 40C65 36 64 32 60 32C60 28 58 22 50 22Z"
          fill="white"
        />
        {/* Hat band shadow detail */}
        <path
          d="M44 42.5H56V45.5C56 46.5 55 47 50 47C45 47 44 46.5 44 45.5V42.5Z"
          fill={textCharcoal}
          opacity="0.1"
        />
      </svg>
    );
  }

  if (variant === 'watermark') {
    return (
      <svg
        viewBox="0 0 500 500"
        className={`${className} pointer-events-none select-none opacity-5 hover:opacity-10 transition-opacity duration-1000`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="translate(100, 100) scale(0.6)">
          {/* Chef Hat */}
          <path
            d="M250 80C190 80 180 120 180 150C140 150 130 180 160 210C160 230 190 240 210 240C210 260 230 280 250 280C270 280 290 260 290 240C310 240 340 230 340 210C370 180 360 150 320 150C320 120 310 80 250 80Z"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
          />
          {/* Fanning Spoons */}
          <path d="M120 180 L170 200" stroke="currentColor" strokeWidth="3" />
          <path d="M380 180 L330 200" stroke="currentColor" strokeWidth="3" />
          <circle cx="110" cy="177" r="12" fill="none" stroke="currentColor" strokeWidth="4" />
          <circle cx="390" cy="177" r="12" fill="none" stroke="currentColor" strokeWidth="4" />

          {/* Typography watermarks */}
          <text
            x="250"
            y="350"
            fontFamily="Playfair Display, serif"
            fontSize="54"
            fill="currentColor"
            fontWeight="bold"
            textAnchor="middle"
          >
            LAM
          </text>
          <text
            x="250"
            y="420"
            fontFamily="Inter, sans-serif"
            fontSize="36"
            fill="currentColor"
            fontWeight="bold"
            letterSpacing="8"
            textAnchor="middle"
          >
            CATERING
          </text>
        </g>
      </svg>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 500 400"
        className="w-full h-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ================= TOP BRAND ICONOGRAPHY ================= */}
        {/* Chef Hat (Base & Puffs) */}
        <g id="chef-hat" transform="translate(0, 5)">
          <path
            d="M250 75 C236 75 233 83 233 89 C220 89 217 99 226 109 C226 115 236 118 242 118 C242 124 249 130 250 130 C251 130 258 124 258 118 C264 118 274 115 274 109 C283 99 280 89 267 89 C267 83 264 75 250 75 Z"
            fill="white"
            stroke={primaryPink}
            strokeWidth="2.5"
          />
          {/* Chef Mustache / Outline detail in dark charcoal */}
          <path
            d="M243 115 H257 V119 H243 V115 Z"
            fill={textCharcoal}
          />
          <path
            d="M247 122 C247 123.5 248.5 124.5 250 124.5 C251.5 124.5 253 123.5 253 122"
            stroke={textCharcoal}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>

        {/* Fanning Cutlery details */}
        {/* Left Spoons */}
        <g id="fanning-left" stroke={primaryPink} strokeWidth="2.5" strokeLinecap="round">
          {/* Angled spoon */}
          <line x1="211" y1="117" x2="191" y2="103" />
          <path d="M191 103C188 100 184 102 181 106C178 110 178 114 182 117C186 120 190 118 191 115Z" fill={primaryPink} />
          
          {/* Horizontal spoon */}
          <line x1="205" y1="135" x2="175" y2="135" />
          <path d="M175 135C175 131.5 171 130 166 135C161 140 165 142 168 140C171 138 175 138.5 175 135Z" fill={primaryPink} />
        </g>

        {/* Right Cutlery */}
        <g id="fanning-right" stroke={primaryPink} strokeWidth="2.5" strokeLinecap="round">
          {/* Angled Fork */}
          <line x1="289" y1="117" x2="309" y2="103" />
          <path d="M309 103 L312 98 M307 101 L310 96 M305 100 L308 95" stroke={primaryPink} strokeWidth="2" />
          
          {/* Horizontal spoon */}
          <line x1="295" y1="135" x2="325" y2="135" />
          <path d="M325 135C325 131.5 329 130 334 135C339 140 335 142 332 140C329 138 325 138.5 325 135Z" fill={primaryPink} />
        </g>

        {/* ================= THE TEXT BRANDING ================= */}
        {/* Premium Lines above and below 'LAM' */}
        <g id="decorative-lines" stroke={primaryPink} strokeWidth="1.5">
          {/* Line 1 Left */}
          <line x1="85" y1="157" x2="190" y2="157" />
          {/* Line 1 Right */}
          <line x1="310" y1="157" x2="415" y2="157" />
        </g>

        {/* Brand Text "LAM" */}
        <text
          x="250"
          y="162"
          fontFamily="Playfair Display, serif"
          fontSize="48"
          fill={textCharcoal}
          fontWeight="700"
          letterSpacing="4"
          textAnchor="middle"
        >
          LAM
        </text>

        {/* Brand Text "CATERING" with gorgeous nested pink heart monogram on the right */}
        <text
          x="242"
          y="218"
          fontFamily="Inter, system-ui, sans-serif"
          fontSize="50"
          fill={primaryPink}
          fontWeight="800"
          letterSpacing="1"
          textAnchor="middle"
        >
          CATERING
        </text>

        {/* Elegant Heart/Flourish signature on the right of CATERING */}
        <g id="monogram-flourish" transform="translate(390, 168)" stroke={primaryPink} strokeWidth="3" fill="none" strokeLinecap="round">
          {/* Upper Heart loops */}
          <path d="M22 25 C31 16, 42 21, 41 33 C40 45, 23 55, 10 52 C2 50, -4 41, 1 31" />
          <path d="M24 37 C29 32, 34 35, 33 41 C32 47, 21 53, 14 51" />
          {/* Swash tail pointing back */}
          <path d="M12 52 C15 57, 18 61, 23 60 C32 58, 30 48, 14 47" strokeWidth="2.5" />
        </g>

        {/* Double boundary lines around SERVICES */}
        <line x1="85" y1="237" x2="415" y2="237" stroke={primaryPink} strokeWidth="1.5" />

        {/* Brand Text "SERVICES" */}
        <text
          x="250"
          y="254"
          fontFamily="Inter, sans-serif"
          fontSize="22"
          fill={textCharcoal}
          fontWeight="900"
          letterSpacing="9"
          textAnchor="middle"
        >
          SERVICES
        </text>

        <line x1="85" y1="262" x2="415" y2="262" stroke={primaryPink} strokeWidth="1.5" />

        {/* ================= BOTTOM CULINARY VESSEL ================= */}
        {/* Hand carved bowl on fire stand with horizontal spoons */}
        <g id="bottom-pot" transform="translate(142, 275)">
          {/* Spoon handle left */}
          <line x1="2" y1="15" x2="40" y2="15" stroke={secondaryGold} strokeWidth="3" strokeLinecap="round" />
          <path d="M2 15C2 10.5 8 9 12 15C16 21 11 22 9 19C7 16.5 2 17 2 15Z" fill={secondaryGold} />

          {/* Spoon handle right */}
          <line x1="178" y1="15" x2="216" y2="15" stroke={primaryPink} strokeWidth="3" strokeLinecap="round" />
          <path d="M216 15C216 10.5 210 9 206 15C202 21 207 22 209 19C211 16.5 216 17 216 15Z" fill={primaryPink} />

          {/* The Main Stew/Chafing Bowl */}
          <path
            d="M48 5 C48 -4 170 -4 170 5 L156 25 C145 27, 72 27, 62 25 Z"
            fill={secondaryGold}
          />
          {/* Hot broth border inside bowl */}
          <path
            d="M80 20 L152 20 C140 23, 110 24, 96 23 Z"
            fill={primaryPink}
          />

          {/* Stand Legs beneath chafing pot */}
          <path
            d="M75 25 L65 42 M143 25 L153 42"
            stroke={textCharcoal}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Join crossbar */}
          <path
            d="M83 31 H135"
            stroke={textCharcoal}
            strokeWidth="2.5"
          />
        </g>
      </svg>
    </div>
  );
};

export default Logo;
