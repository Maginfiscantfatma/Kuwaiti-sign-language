/** Places in Kuwait, from left to right. The ground is at 320. Colours first, then loose pen lines on top. */
export function Landmarks() {
  return (
    <svg className="landmarks" viewBox="0 0 1600 400" aria-hidden="true">
      <g filter="url(#wash)">
        <KuwaitTowersPaint />
        <OldHousesPaint />
        <MallPaint />
        <PublicBuildingsPaint />
        {BUSHES.map(([x, color]) => <path key={x} fill={color} d={`M${x} 324Q${x - 6} 304 ${x + 12} 304Q${x + 20} 290 ${x + 34} 301Q${x + 54} 298 ${x + 52} 324Z`} />)}
        {PALMS.map(([x, size]) => <PalmPaint key={x} x={x} size={size} />)}
      </g>
      <g className="pen" filter="url(#ink)">
        <path d="M96 320L111 34L126 320M66 158Q111 176 156 158M69 146Q111 128 153 146M93 97H129M190 320L200 118L210 320M170 212Q200 224 230 212M52 320L58 130L64 320" />
        <path d="M385 320V236H505V320M385 248H505M396 236V228H404V236M420 236V228H428V236M444 236V228H452V236M468 236V228H476V236M430 320V276Q444 262 458 276V320M444 268V320M400 268H416V290H400ZM474 268H490V290H474ZM505 262H610V320M520 236V190H556V262M528 198V228M538 198V228M548 198V228M540 320V286H566V320M580 282H598V300H580Z" />
        <path d="M800 320V262H1060V320M826 262Q930 168 1034 262M864 262Q930 196 996 262M900 262Q930 222 960 262M930 214V262M880 226L890 262M980 226L970 262M822 320V292Q838 274 854 292V320M868 320V292Q884 274 900 292V320M960 320V292Q976 274 992 292V320M1006 320V292Q1022 274 1038 292V320M912 320V284H948V320M930 284V320" />
        <path d="M1130 250Q1180 262 1232 226Q1284 262 1336 250M1144 254V320M1170 256V320M1196 250V320M1232 230V320M1268 250V320M1294 256V320M1322 254V320M1404 320L1412 44L1420 320M1392 128H1432L1424 158H1400ZM1462 320V96L1506 70V320M1476 92L1484 320M1492 82V320" />
      </g>
    </svg>
  );
}

function KuwaitTowersPaint() {
  return (
    <>
      <path fill="#cdbfa8" d="M92 322L111 32L130 322ZM186 322L200 116L214 322ZM49 322L58 128L67 322Z" />
      <circle fill="#5f98a0" cx={111} cy={152} r={45} />
      <circle fill="#6fa5aa" cx={111} cy={92} r={19} />
      <circle fill="#5f98a0" cx={200} cy={208} r={32} />
    </>
  );
}

/** Old mud houses with a wind tower and wooden doors. */
function OldHousesPaint() {
  return (
    <>
      <path fill="#d9b27c" d="M383 322V234H507V322Z" />
      <path fill="#c99b62" d="M505 322V260H612V322ZM518 262V188H558V262Z" />
      <path fill="#8a5a33" d="M430 322V276Q444 262 458 276V322ZM540 322V286H566V322ZM400 268H416V290H400ZM474 268H490V290H474ZM580 282H598V300H580Z" />
    </>
  );
}

/** The Avenues: a long front of arches under a glass roof. */
function MallPaint() {
  return (
    <>
      <path fill="#a9c3c6" d="M826 264Q930 166 1034 264Z" />
      <path fill="#dcc7a2" d="M798 322V260H1062V322Z" />
      <path fill="#b98a4a" d="M822 322V292Q838 274 854 292V322ZM868 322V292Q884 274 900 292V322ZM960 322V292Q976 274 992 292V322ZM1006 322V292Q1022 274 1038 292V322Z" />
      <path fill="#7fa3a8" d="M912 322V284H948V322Z" />
    </>
  );
}

/** The parliament with its curved roof, the Liberation Tower and a glass tower. */
function PublicBuildingsPaint() {
  return (
    <>
      <path fill="#cbb892" d="M1146 322V262H1320V322Z" />
      <path fill="#eee0c4" d="M1126 246Q1180 258 1232 220Q1284 258 1340 246V260Q1284 270 1232 236Q1180 270 1126 260Z" />
      <path fill="#b9a68c" d="M1402 322L1412 42L1422 322ZM1390 126H1434L1425 160H1399Z" />
      <path fill="#94b1b8" d="M1460 322V96L1508 68V322Z" />
    </>
  );
}

const BUSHES: [number, string][] = [[232, "#a9cc8f"], [350, "#c3dcab"], [614, "#b4d29a"], [752, "#c3dcab"], [1066, "#a9cc8f"], [1330, "#c3dcab"], [1514, "#b4d29a"]];
const PALMS = [[292, 1], [336, 0.75], [664, 1.1], [726, 0.8], [1098, 0.95], [1364, 0.7], [1556, 1.05]];

function PalmPaint({ x, size }: { x: number; size: number }) {
  return (
    <g transform={`translate(${x} 322) scale(${size})`}>
      <path fill="#9b6f45" d="M-5 0Q-1 -60 3 -112H9Q7 -60 7 0Z" />
      <path fill="#86ad68" d="M6 -112Q-22 -138 -48 -98Q-22 -118 6 -112ZM6 -112Q-14 -160 -44 -138Q-14 -138 6 -112ZM6 -112Q0 -158 22 -166Q14 -138 6 -112ZM6 -112Q34 -154 58 -128Q30 -134 6 -112ZM6 -112Q40 -128 54 -88Q34 -114 6 -112ZM6 -112Q-16 -108 -26 -76Q-8 -96 6 -112Z" />
      <path fill="#b8742f" d="M-2 -108Q-6 -92 2 -90Q6 -98 4 -108ZM10 -108Q16 -96 12 -88Q6 -94 7 -106Z" />
    </g>
  );
}
