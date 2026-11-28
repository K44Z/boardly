import Image from "next/image";
import { cn } from "@/lib/utils";

type Art = { src: string; alt: string; pos?: string; ratio?: string };

// Public-domain watercolors from Wikimedia Commons (see credits in the footer).
const art = {
  hero: { src: "/art/hero.webp", alt: "Oxford from a hay field, watercolor" },
  gather: { src: "/art/ch2.webp", alt: "San Vigilio, lakeshore watercolor" },
  close: { src: "/art/close.webp", alt: "Cottage at Fairford, watercolor" },
  // Real screenshots of the app, pre-cropped; ratio is the crop size so the frame fits exactly.
  shotBoard: { src: "/art/shot-board.webp", alt: "A Boardly board with lists and cards", ratio: "740 / 616" },
  shotCard: { src: "/art/shot-card.webp", alt: "A Boardly card with comments", ratio: "680 / 510" },
  shotStats: { src: "/art/shot-stats.webp", alt: "Boardly board analytics", ratio: "1000 / 525" },
} satisfies Record<string, Art>;

export type ArtKey = keyof typeof art;

export function Landscape({
  art: key,
  className,
  veil = false,
  priority = false,
}: {
  art: ArtKey;
  className?: string;
  // Washes the painting toward the page color so text on top stays readable.
  veil?: boolean;
  priority?: boolean;
}) {
  const { src, alt, pos, ratio }: Art = art[key];
  return (
    <div className={cn("relative isolate overflow-hidden", className)}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 768px) 50vw, 100vw"
        className={cn("object-cover", pos)}
      />
      {veil && <div className="absolute inset-0 bg-[var(--paper)]/45" />}
    </div>
  );
}
