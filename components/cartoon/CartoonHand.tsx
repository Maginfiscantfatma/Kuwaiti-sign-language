import type { Digit, HandShape } from "@/data/handShapes";

const line = (points: readonly (readonly [number, number])[]) => `M${points.map((p) => p.join(" ")).join("L")}`;
const NAMES = ["little", "ring", "middle", "index", "thumb"];

/** A right hand drawn around its palm. Every shape has the same parts, so the browser can move one into the next. */
export function CartoonHand({ shape }: { shape: HandShape }) {
  const palm = `${line(shape.palm)}Z`;
  const parts = shape.digits.map((digit, i) => ({ ...digit, name: digit.near ? `${NAMES[i]} near` : NAMES[i], d: line(digit.points) }));
  const on = (layer: Digit["layer"]) => parts.filter((p) => p.layer === layer);
  const separate = (layer: Digit["layer"]) =>
    on(layer).map(({ name, d }) => (
      <g key={name}>
        <path className={`digit digit-edge ${name}`} d={d} />
        <path className={`digit digit-skin ${name}`} d={d} />
      </g>
    ));
  return (
    <g className="cartoon-hand">
      <path className="wrist-edge" d="M0 12V30" />
      {separate("tip")}
      <path className="palm palm-edge" d={palm} />
      {on("back").map(({ name, d }) => <path key={name} className={`digit digit-outline ${name}`} d={d} />)}
      {on("back").map(({ name, d }) => (
        <g key={name}>
          <path className={`digit digit-crease ${name}`} d={d} />
          <path className={`digit digit-skin ${name}`} d={d} />
        </g>
      ))}
      <path className="palm palm-skin" d={palm} />
      <path className="wrist-skin" d="M0 12V30" />
      {separate("front")}
    </g>
  );
}
