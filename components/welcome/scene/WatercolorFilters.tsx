/** Makes plain shapes look like watercolour: uneven edges, uneven colour, and a darker rim where the paint dries. */
export function WatercolorFilters() {
  return (
    <svg className="scene-filters" width="0" height="0" aria-hidden="true">
      <filter id="wash" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" result="grain" />
        <feDisplacementMap in="SourceGraphic" in2="grain" scale="7" xChannelSelector="R" yChannelSelector="G" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="0.014 0.02" numOctaves="4" seed="9" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.2 0 0 0 -0.4" result="water" />
        <feComposite in="shape" in2="water" operator="in" result="paint" />
        <feGaussianBlur in="shape" stdDeviation="2" result="soft" />
        <feComposite in="shape" in2="soft" operator="arithmetic" k2="1" k3="-0.9" result="rim" />
        <feMerge><feMergeNode in="paint" /><feMergeNode in="rim" /></feMerge>
      </filter>
      <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="2" />
        <feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
