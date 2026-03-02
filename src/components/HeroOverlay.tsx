/**
 * Hero text overlay: HTML/CSS for correct font rendering + subtle SVG
 * displacement filter for the liquid/wavy effect (matches reference site).
 */
export default function HeroOverlay() {
  return (
    <>
      <svg aria-hidden className="hero__svg-defs">
        <defs>
          <filter id="hero-liquid" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.02"
              numOctaves="2"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                values="0.015 0.02;0.018 0.025;0.015 0.02"
                dur="12s"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <div className="hero__overlay" style={{ filter: 'url(#hero-liquid)' }}>
        <img
          src="/danysof4.png"
          alt=""
          className="hero__monogram"
          aria-hidden
        />
        <h1 className="hero__title">
          LOVE<br />
          CELEBRATION<br />
          INSIDE A<br />
          LUCID DREAM
        </h1>
      </div>
    </>
  )
}
