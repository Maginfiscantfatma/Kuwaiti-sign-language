/** A low red sports car, drawn loosely. It has no badge and copies no real model. */
export function SportsCar() {
  return (
    <svg className="sports-car" viewBox="-60 -6 330 96" aria-hidden="true">
      <g filter="url(#wash)">
        <path fill="#c9a98a" opacity={0.6} d="M-56 74Q100 66 262 76Q100 88 -56 80Z" />
        <path fill="#d9a08c" opacity={0.7} d="M-54 38Q-20 34 10 38V42Q-20 42 -54 38ZM-40 54Q-16 50 10 53V57Q-16 58 -40 54Z" />
        <path fill="#bf3f2b" d="M8 52C8 38 12 30 24 28L60 26C82 11 104 7 126 7C150 7 166 17 184 27C214 30 242 37 252 49C254 56 251 61 245 62H223A21 21 0 0 0 181 62H85A22 22 0 0 0 41 62H16C9 61 8 57 8 52Z" />
        <path fill="#5b4a45" d="M90 26C104 14 118 12 130 12C148 13 160 20 174 29L98 30Z" />
        <path fill="#7a2418" d="M82 36L112 40L104 50L86 48ZM238 45L250 50L236 52Z" />
        <circle fill="#3d302b" cx={63} cy={63} r={17} /><circle fill="#3d302b" cx={202} cy={63} r={17} />
      </g>
      <circle fill="#d8c8b0" cx={63} cy={63} r={8} /><circle fill="#d8c8b0" cx={202} cy={63} r={8} />
      <path className="pen" filter="url(#ink)" d="M10 50C8 36 14 29 26 28L60 26C84 9 106 6 128 7C152 8 168 18 186 27C214 30 242 38 252 49M112 32L108 60M174 30Q178 44 172 60M134 12L132 30M14 34L28 32M4 24L30 22" />
    </svg>
  );
}
