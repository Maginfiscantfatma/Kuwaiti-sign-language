import { Landmarks } from "./Landmarks";
import { SportsCar } from "./SportsCar";
import { WatercolorFilters } from "./WatercolorFilters";

/** A watercolour behind the greeting: a car drives past places in Kuwait, along the sea. Only for looks. */
export function KuwaitScene() {
  return (
    <div className="scene" aria-hidden="true">
      <WatercolorFilters />
      <svg className="scene-ground" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMax slice">
        <g filter="url(#wash)">
          <path fill="#a5c6cb" d="M-20 262Q250 254 500 262T1020 260V326H-20Z" />
          <path fill="#ead7b2" d="M-20 312Q250 304 500 314T1020 310V420H-20Z" />
          <path fill="#b5cf9f" d="M-20 322Q120 308 260 320T540 320T800 318T1020 320V348H-20Z" />
          <path fill="#cfe0bd" d="M-20 382Q250 374 520 384T1020 380V420H-20Z" />
          <path fill="#b9a893" d="M-20 346Q300 340 600 346T1020 344V384Q500 392 -20 384Z" />
        </g>
        <path className="pen" filter="url(#ink)" d="M40 282Q60 276 80 282T120 282M300 292Q320 286 340 292T380 292M620 280Q640 274 660 280T700 280M860 294Q880 288 900 294T940 294" />
      </svg>
      {/* Twice, so the end meets the start. */}
      <div className="scene-places"><Landmarks /><Landmarks /></div>
      <SportsCar />
    </div>
  );
}
