/** Layered waves in the site's colours. The last layer has the colour of what comes under it. */
export function Waves({ className }: { className: string }) {
  return (
    <svg className={`waves ${className}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-240 52C-120 12 0 12 120 48S360 84 480 48S720 12 840 48S1080 84 1200 48S1440 12 1560 48S1680 70 1720 60V130H-240Z" />
      <path d="M-240 60C-140 92 -20 92 100 62S340 30 460 62S700 94 820 62S1060 30 1180 62S1420 94 1540 62S1680 50 1720 54V130H-240Z" />
      <path d="M-240 84C-120 56 20 56 160 82S420 108 560 82S820 56 960 82S1220 108 1360 82S1620 56 1720 76V130H-240Z" />
      <path d="M-240 100C-100 118 40 118 180 100S460 84 600 100S880 118 1020 100S1300 84 1440 100S1660 114 1720 106V130H-240Z" />
    </svg>
  );
}
