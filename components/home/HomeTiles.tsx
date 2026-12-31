import Link from "next/link";
import { Icon, type IconName } from "../Icon";

export type Tile = { href: string; icon: IconName; label: string };

/** Big, easy links. */
export function HomeTiles({ tiles, look = "brown" }: { tiles: Tile[]; look?: "brown" | "green" }) {
  return (
    <ul className={`home-tiles home-tiles-${look}`}>
      {tiles.map(({ href, icon, label }) => (
        <li key={href}>
          <Link href={href}><span className="icon-tile"><Icon name={icon} /></span>{label}</Link>
        </li>
      ))}
    </ul>
  );
}
