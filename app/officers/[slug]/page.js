import Link from "next/link";
import { notFound } from "next/navigation";
import { officers } from "@/lib/officerProfiles";
import { ACADEMIC_YEAR } from "@/lib/content/org";
import { CONTACT_EMAIL } from "@/lib/content/site";
import SiteShell from "@/components/site/SiteShell";
import { CardPreview } from "@/components/site/DigitalId";

export function generateStaticParams() {
  return officers.map(({ slug }) => ({ slug }));
}

async function findOfficer(params) {
  const { slug } = await params;
  return officers.find(p => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }) {
  return { title: (await findOfficer(params)).name };
}

export default async function OfficerPage({ params }) {
  const person = await findOfficer(params);
  return (
    <SiteShell>
      <section className="wrap officer-page">
        <div>
          <Link href="/about#officers">← All officers</Link>
          <p className="kicker">{person.group}</p>
          <h1>{person.name}</h1>
          <p>{person.role} · A.Y. {ACADEMIC_YEAR}</p>
          <a className="btn btn-primary" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("For " + person.name)}`}>Email via CompSciety</a>
        </div>
        <CardPreview person={person} />
      </section>
    </SiteShell>
  );
}
