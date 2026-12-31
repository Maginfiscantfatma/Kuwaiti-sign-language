import type { CSSProperties } from "react";
import type { GreetingPose } from "@/data/greeting";
import { GreetingArm } from "./GreetingArm";

/** A cartoon man in a dishdasha, ghutra and iqal. Never mirrored for right-to-left. */
export function KuwaitiMan({ pose, label }: { pose: GreetingPose; label: string }) {
  return (
    <svg className="greeting" viewBox="-10 0 420 520" role="img" aria-label={label} style={{ "--move": `${pose.move}ms` } as CSSProperties}>
      <circle className="greeting-sun" cx={200} cy={250} r={188} />
      {/* The ends of the ghutra behind the shoulders */}
      <path className="dress" d="M200 62C140 62 130 110 130 160C130 215 116 250 98 292Q150 318 200 300Q250 318 302 292C284 250 270 215 270 160C270 110 260 62 200 62Z" />
      <path className="greeting-skin" d="M180 195H220V240Q200 256 180 240Z" />
      <path className="greeting-shade" d="M180 205Q200 226 220 205V214Q200 236 180 214Z" />
      {/* Dishdasha */}
      <path className="dress" d="M178 232C138 242 100 250 96 296L84 540H316L304 296C300 250 262 242 222 232Q200 250 178 232Z" />
      <path className="dress" d="M177 224Q200 246 223 224L226 240Q200 264 174 240Z" />
      <path className="dress-line" d="M193 257V372H207V257M112 330Q122 420 112 520M288 330Q278 420 288 520M236 322H272V352Q254 364 236 352Z" />
      <path className="greeting-pen" d="M262 312V336" />
      {[276, 306, 336].map((y) => <circle key={y} className="greeting-button" cx={200} cy={y} r={3} />)}
      {/* Face */}
      <ellipse className="greeting-skin" cx={200} cy={152} rx={49} ry={60} />
      <path className="greeting-hair" d="M152 150C152 215 178 219 200 219C222 219 248 215 248 150C245 176 236 184 222 180Q200 170 178 180C164 184 155 176 152 150Z" />
      <path className="greeting-mouth" d="M182 186Q200 192 218 186Q214 206 200 206Q186 206 182 186Z" />
      <path className="greeting-teeth" d="M185 188Q200 193 215 188Q213 196 200 196Q187 196 185 188Z" />
      <path className="greeting-hair" d="M200 175C190 170 178 174 173 184Q188 186 200 181Q212 186 227 184C222 174 210 170 200 175Z" />
      <path className="greeting-shade" d="M199 146Q209 164 197 167Q188 166 191 160Q200 160 199 146Z" />
      {[179, 221].map((x) => (
        <g key={x}>
          <ellipse className="greeting-white" cx={x} cy={145} rx={9.5} ry={10} />
          <circle className="greeting-ink" cx={x + (200 - x) * 0.03} cy={146} r={6.5} />
          <circle className="greeting-white" cx={x + 2.500} cy={143} r={2.200} />
        </g>
      ))}
      <path className="greeting-brow" d="M167 131Q178 122 190 129M210 129Q222 122 233 131" />
      {/* Ghutra over the head, then the iqal */}
      <path className="dress" d="M148 130C142 186 140 232 116 296Q152 306 166 270C160 232 152 190 158 140Z" />
      <path className="dress" d="M252 130C258 186 260 232 284 296Q248 306 234 270C240 232 248 190 242 140Z" />
      <path className="dress" d="M143 146C138 92 158 60 200 60C242 60 262 92 257 146C246 128 226 122 200 114C174 122 154 128 143 146Z" />
      <path className="dress-line" d="M200 114V101M172 118Q168 110 169 106M228 118Q232 110 231 106" />
      <path className="greeting-iqal" d="M145 104Q200 82 255 104M148 90Q200 69 252 90" />
      <GreetingArm pose={pose.left} side="left" />
      <GreetingArm pose={pose.right} side="right" />
    </svg>
  );
}
