import { masks } from "@/lib/content/portraitMasks";
import { initials } from "@/lib/text";

export default function OfficerPortrait({ person }) {
  if (!person.photo) return <span>{initials(person.name)}</span>;
  const key = person.photo.match(/^\/officers\/([a-z]+)\.jpg$/)?.[1];
  const points = masks[key]?.split(" ").map(pair =>
    pair.split(",").map(n => (Number(n) / 144) * 100 + "%").join(" ")
  );
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt="" src={key === "ellah" ? "/officers/ellah-id.png" : person.photo}
    style={{ clipPath: points && `polygon(${points.join(",")})` }} />;
}
