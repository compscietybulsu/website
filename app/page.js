import Link from "next/link";
import { ArrowRight, ArrowUpRight, Send } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import SectionHead from "@/components/site/SectionHead";
import HeroCollage from "@/components/site/HeroCollage";
import LatestPosts from "@/components/site/LatestPosts";
import HomeEvents from "@/components/site/HomeEvents";
import ProjectCard from "@/components/site/ProjectCard";
import RoleIcon from "@/components/site/RoleIcon";
import FaqList from "@/components/site/FaqList";
import PartnersReel from "@/components/site/PartnersReel";
import BoardPreview from "@/components/site/BoardPreview";
import Announcements from "@/components/site/Announcements";
import JoinCta from "@/components/site/JoinCta";
import { ROLES } from "@/lib/content/membership";
import { PROJECTS } from "@/lib/content/showcase";
import { SIGNUP_FORM, VALUES } from "@/lib/content/site";

export default function Home() {
  return (
    <SiteShell>
      <section className="hero band t1">
        <div className="wrap">
          <div>
            <p className="hero-tag">CompSciety</p>
            <h1>
              Where <span className="hero-word">CSters</span> code, create, and connect.
            </h1>
            <p className="lede">
              Join BulSU students from every college for workshops, competitions and hands-on projects.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={SIGNUP_FORM} target="_blank" rel="noopener noreferrer">
                Connect with us <ArrowRight aria-hidden="true" />
              </a>
              <Link className="btn btn-glass" href="/get-involved">
                Explore paths <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <HeroCollage />
        </div>
      </section>

      <Announcements />

      <section className="band t2">
        <div className="wrap">
          <div className="head agenda-head">
            <h2>Events</h2>
            <Link href="/events" className="btn btn-glass btn-sm">
              All events <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <HomeEvents />
        </div>
      </section>

      <section className="band t1">
        <div className="wrap">
          <SectionHead kicker="blog" title="Latest from CompSciety" sub="Wins, explainers and announcements from the org." href="/blog" cta="Read the blog" />
          <LatestPosts />
        </div>
      </section>

      <section className="band t2">
        <div className="wrap">
          <SectionHead kicker="showcase" title="Made by CSters" sub="Projects, builds and creative work from our members." href="/showcase" cta="See the showcase" />
          <div className="projects">
            {PROJECTS.slice(0, 3).map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="band t1">
        <div className="wrap">
          <SectionHead
            kicker="get involved"
            title="Code, create or connect"
            sub="Every member picks a path. All three carry the same rights and the same say."
            href="/get-involved"
            cta="Explore paths"
          />
          <div className="role-cards">
            {ROLES.map((r) => (
              <Link key={r.id} className="role-card glass spot" href="/get-involved">
                <span className="ico">
                  <RoleIcon name={r.icon} />
                </span>
                <h3>{r.name}</h3>
                <p>{r.description.split(". ")[0]}.</p>
                <span className="mono">
                  → {r.committees.slice(0, 2).join(", ")}
                  {r.committees.length > 2 ? "…" : ""}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band t2">
        <div className="wrap">
          <SectionHead kicker="about" title="Not just keeping up with the times" href="/about" cta="About us" />
          <div className="about-prev">
            <div className="copy glass">
              <h3>
                We&apos;re here to help <span className="grad-text">define</span> them.
              </h3>
              <p>
                CompSciety builds a strong, united and future-ready generation of Computer Science students, students from allied fields and tech enthusiasts, and helps move Computer Science forward within and beyond the
                university.
              </p>
              <div className="values">
                {VALUES.map((v) => (
                  <span key={v}>{v}</span>
                ))}
              </div>
            </div>
            <BoardPreview />
          </div>
        </div>
      </section>

      <section className="band t1">
        <div className="wrap">
          <SectionHead kicker="faq" title="Quick answers" href="/faq" cta="More answers" />
          <div style={{ maxWidth: 820 }}>
            <FaqList limit={3} />
          </div>
        </div>
      </section>

      <section className="band t2">
        <div className="wrap">
          <JoinCta />
        </div>
      </section>

      <section className="band t1" id="partners">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="kicker">partners</p>
              <h2>Built with people who back students</h2>
            </div>
            <p className="sub" style={{ margin: 0 }}>
              Hover to pause the reel.
            </p>
          </div>
          <PartnersReel />
          <div className="partners-foot">
            <span>
              Host a workshop, mentor students or sponsor an event.
              our members.
            </span>
            <Link className="link" href="/contact">
              Partner with CompSciety <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="band t2 feedback-band">
        <div className="wrap">
          <div className="feedback-panel">
            <span className="feedback-icon" aria-hidden="true">
              <Send size={36} strokeWidth={1.5} />
            </span>
            <div>
              <h2>Got an idea, <span className="hero-word">CSters</span>?</h2>
              <p>You can stay anonymous.</p>
            </div>
            <Link className="btn btn-primary" href="/contact">
              Share an idea <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
