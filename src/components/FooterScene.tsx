import Image from "next/image";
import { BannerParticles } from "@/components/BannerParticles";

/**
 * The illustrated band the page comes to rest on.
 *
 * The hero opens on this artwork and the footer closes on it, so the page is
 * book-ended rather than just stopping. It is anchored to the bottom of the
 * frame (`object-bottom`) so you get the flower field and the seated figure
 * rather than the empty sky, and masked to nothing at the top so it emerges out
 * of the page instead of starting on a hard edge.
 *
 * Full-bleed: it breaks the content column deliberately, which is the whole
 * effect. The petals are the same canvas the hero uses.
 */

const FADE = "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 22%, black 55%)";

export function FooterScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative left-1/2 w-screen -translate-x-1/2 select-none"
      style={{ height: 340 }}
    >
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ maskImage: FADE, WebkitMaskImage: FADE }}
      >
        <Image
          src="/banner-light.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={70}
          className="object-cover object-bottom dark:hidden"
        />
        <Image
          src="/banner-dark.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={70}
          className="hidden object-cover object-bottom dark:block"
        />
        <BannerParticles />
      </div>

      {/* Settles the artwork into the page background at the very bottom edge. */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent dark:from-black" />
    </div>
  );
}
