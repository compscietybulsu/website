import Image from "next/image";
import Link from "next/link";

// Bundled with the site so the hero never waits on, or breaks with, the events API.
const POSTERS = [
  { src: "/home/web-dev-workshop.jpg", title: "DICT Web Dev Workshop" },
  { src: "/home/innovation-bootcamp.jpg", title: "Innovation Bootcamp" },
  { src: "/home/claude-code.jpg", title: "How to Use Claude Code" },
];

export default function HeroCollage() {
  return (
    <div className="collage">
      <div className="collage-posters">
        {POSTERS.map((p) => (
          <Link key={p.src} href="/events" className="collage-poster" aria-label={`${p.title}: see all events`}>
            <Image src={p.src} alt="" fill sizes="(max-width: 900px) 33vw, 200px" />
          </Link>
        ))}
      </div>
      <Link href="/about" className="collage-photo">
        <Image
          src="/assets/HowWeStarted.jpeg"
          alt="CompSciety members gathered around their booth at KAFEDBAHAY"
          fill
          preload
          sizes="(max-width: 900px) 92vw, 540px"
        />
      </Link>
    </div>
  );
}
