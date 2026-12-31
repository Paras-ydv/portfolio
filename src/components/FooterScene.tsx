import Image from "next/image";
import { BannerParticles } from "@/components/BannerParticles";

/**
 * The illustrated band the page comes to rest on.
 *
 * Same world as the hero, deliberately not the same picture: the hero is the
 * wide shot with sky, horizon and the seated figure, and this is a macro crop
 * of the flower field alone - no figure, no horizon. Running the identical
 * image top and bottom read as a repeat rather than a book-end.
 *
 * Masked to nothing at the top so it emerges out of the page instead of
 * starting on a hard edge.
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
          src="/footer-field-light.webp"
          alt=""
          fill
          sizes="100vw"
          quality={70}
          className="object-cover object-bottom dark:hidden"
        />
        <Image
          src="/footer-field-dark.webp"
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
