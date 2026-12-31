"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Rotate3D, RotateCcw, Sparkles } from "lucide-react";
import Image from "next/image";
import logo from "@/assets/logo.png";
import { ACADEMIC_YEAR } from "@/lib/content/org";
import { CONTACT_EMAIL } from "@/lib/content/site";
import OfficerPortrait from "./OfficerPortrait";
import { profileFor } from "@/lib/officerProfiles";
import { useOrg } from "@/lib/useOrg";
import styles from "./DigitalId.module.css";

function Face({ person, back }) {
  const profile = profileFor(person);
  const words = person.name.trim().split(/\s+/);
  const surname = words.pop();
  return (
      <div className={styles.card}>
        <span className={styles.spine} aria-hidden="true">COMPSCIETY</span>
        <Image className={styles.logo} src={logo} width={54} height={54} alt="CompSciety" />
        <span className={styles.year}>A.Y. {ACADEMIC_YEAR}</span>
        {back ? (
          <>
            <div className={styles.info}>
              Computer Science<br /><strong>Society · BulSU</strong>
              <small>Officer identification card</small>
            </div>
            <div className={styles.reverse}>
              {profile ? (
                <Image src={`/officer-qr/${profile.slug}.png`} alt="Officer profile QR code" unoptimized width={180} height={180} className={styles.qr} />
              ) : <b>{person.name}</b>}
              <span>For membership inquiries</span>
              <span>{CONTACT_EMAIL}</span>
            </div>
          </>
        ) : (
          <>
            <div className={person.photo ? styles.cutout : styles.portrait}>
              <OfficerPortrait person={person} />
            </div>
            <div className={styles.details}>
              <b style={{ fontSize: person.name.length > 38 ? "4cqw" : person.name.length > 26 ? "5cqw" : undefined }}>
                {words.join(" ")} <strong>{surname}</strong>
              </b>
              <span>{person.role}</span>
            </div>
          </>
        )}
        <span className={styles.identifier}>Officer ID</span>
      </div>
  );
}

function Pack() {
  return (
    <span className={styles.pack} aria-hidden="true">
      <span className={styles.strip}>Tear here ⟶</span>
      <span className={styles.foil}>
        <span>Bulacan State University</span>
        <b>CompSciety</b>
        <Image src={logo} alt="" width={184} height={184} draggable={false} />
        <strong>Officer ID</strong>
        <span>A.Y. {ACADEMIC_YEAR} · 01 card</span>
      </span>
    </span>
  );
}

function shine(event) {
  const deck = event.currentTarget;
  const box = deck.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  deck.style.setProperty("--light", (x * 120 - 10) + "%");
  deck.style.setProperty("--tilt", ((x - .5) * 10) + "deg");
}

export function CardPreview({ person, showcase = false }) {
  const [back, setBack] = useState(false);
  const [sealed, setSealed] = useState(showcase);
  const [edition, setEdition] = useState(0);
  const deck = useRef(null);

  function openPack() {
    setBack(false);
    setEdition(n => n + 1);
    setSealed(false);
    deck.current.focus({ preventScroll: true });
  }

  return (
    <div className={styles.viewer}>
      <button type="button" ref={deck} className={showcase ? styles.deck : styles.single}
        data-back={back} data-sealed={sealed}
        aria-label={sealed ? "Open ID pack" : back ? "Show front of card" : "Show back of card"}
        onPointerMove={showcase ? shine : undefined}
        onPointerLeave={event => {
          event.currentTarget.style.removeProperty("--tilt");
          event.currentTarget.style.removeProperty("--light");
        }}
        onClick={sealed ? openPack : () => setBack(!back)}>
        <span key={edition} className={showcase && !sealed ? styles.reveal : styles.stack}>
          {[false, true].map(side => (
            <span key={String(side)} className={styles.face} aria-hidden={sealed || side !== back}>
              <Face person={person} back={side} />
            </span>
          ))}
          {showcase && <>
            <Pack />
            <span className={styles.burst} aria-hidden="true">
              {Array.from({ length: 20 }, (_, i) => (
                <i key={i} style={{ "--angle": i * 18 + "deg", "--reach": (i % 3) * 13 + 78 + "%" }} />
              ))}
            </span>
          </>}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {sealed ? "Pack ready" : back ? person.name + ", " + CONTACT_EMAIL : person.name + ", " + person.role}
      </span>
      {sealed ? (
        <button type="button" className={styles.open} onClick={openPack}>
          <Sparkles size={19} aria-hidden="true" /> Open pack
        </button>
      ) : (
        <div className={styles.controls}>
          <div className={styles.switcher} role="group" aria-label="Card side">
            <button type="button" aria-pressed={!back} onClick={() => setBack(false)}>Front</button>
            <Rotate3D size={18} aria-hidden="true" />
            <button type="button" aria-pressed={back} onClick={() => setBack(true)}>Back</button>
          </div>
          {showcase && <button type="button" className={styles.replay} onClick={openPack} aria-label="Replay pack opening" title="Replay pack opening">
            <RotateCcw size={18} aria-hidden="true" />
          </button>}
        </div>
      )}
    </div>
  );
}

export default function DigitalId() {
  const { executives, committees } = useOrg();
  const [selected, setSelected] = useState("");
  const roster = [
    ...Object.values(executives),
    ...committees.flatMap(c => [c.head, ...c.team]),
  ].filter(person => person.name);
  const keyFor = person => person.name + "|" + person.role;
  const officer = roster.find(person => keyFor(person) === selected) ?? roster[0];
  return (
    <section className={styles.stage}>
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>CompSciety <span>/</span> A.Y. {ACADEMIC_YEAR}</p>
          <h1>Digital <span>ID.</span></h1>
          <p>Choose an officer to open their official CompSciety ID.</p>
          <label className={styles.field}>Officer
            <select value={keyFor(officer)} onChange={event => setSelected(event.target.value)}>
              {roster.map(person => (
                <option key={keyFor(person)} value={keyFor(person)}>{person.name}</option>
              ))}
            </select>
          </label>
        </div>
        <CardPreview key={keyFor(officer)} showcase person={officer} />
        <div className={styles.links}>
          <Link href="/about#officers">Meet the officers <ArrowRight size={17} /></Link>
          <Link href="/get-involved">How to join <ArrowUpRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}
