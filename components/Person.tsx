const MOUTHS = {
  smile: "M109 99Q120 107 131 99",
  happy: "M104 96Q120 114 136 96",
  sad: "M106 106Q120 92 134 106",
  talk: "M111 98Q120 93 129 98Q120 113 111 98",
};

/** The person in every drawing: head and body only, with no arms and so no sign. */
export function Person({ mood = "smile" }: { mood?: keyof typeof MOUTHS }) {
  return (
    <>
      <path className="signer-hair" d="M80 82C76 30 164 30 160 82L156 98H84Z" />
      <path className="signer-skin" d="M107 100H133V136H107Z" />
      <ellipse className="signer-skin" cx={120} cy={80} rx={34} ry={39} />
      <path className="signer-hair" d="M83 76C80 34 160 34 157 76C140 70 126 64 118 56C110 65 98 73 83 76Z" />
      <path className="signer-face" d={`M103 80V83M137 80V83${MOUTHS[mood]}`} />
      {mood === "sad" && <path className="signer-face" d="M97 73L108 69M143 73L132 69" />}
      <path className="signer-body" d="M42 244C42 168 62 144 102 136Q120 150 138 136C178 144 198 168 198 244Z" />
    </>
  );
}
