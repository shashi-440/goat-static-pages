import { useEffect, useRef, useState } from "react";
import Image from "@Components/Image";
import CustomLink from "@Components/CustomLink";
// Shared with About Us / Scholarship rather than copied, so every v2 page uses
// one scroll-reveal.
import Reveal from "../../../AboutUsV2/components/Reveal/Reveal";
import styles from "./Hero.module.scss";
// Encoded at 2400px wide (q82, 4:4:4 chroma) — the hero paints full-bleed at
// 100vw before it shrinks. Living room is 1536px, which is all the source there is.
import heroCourtyardImg from "../../assets/hero-courtyard.jpg";
import heroSharedRoomImg from "../../assets/hero-shared-room.jpg";
import heroLivingRoomImg from "../../assets/hero-living-room.jpg";
import heroDuskImg from "../../assets/hero-dusk.jpg";
import heroDeskImg from "../../assets/hero-bg.jpg";
// 1672px at source, encoded at native size (q82, 4:4:4 chroma): they soften a
// little at full-bleed until higher-resolution originals exist.
import heroCampusWindowImg from "../../assets/hero-campus-window.jpg";
import heroBrickStudioImg from "../../assets/hero-brick-studio.jpg";
import heroTownhouseImg from "../../assets/hero-townhouse.jpg";
import heroBayWindowImg from "../../assets/hero-bay-window.jpg";
import heroLeafSketchImg from "../../assets/hero-leaf-sketch.jpg";
import heroAtticLoftImg from "../../assets/hero-attic-loft.jpg";
import heroBlueTableImg from "../../assets/hero-blue-table.jpg";
import heroSketchbookImg from "../../assets/hero-sketchbook.jpg";
import avatar1 from "../../assets/testimonial-avatar-1.png";
import avatar2 from "../../assets/testimonial-avatar-2.png";
import avatar3 from "../../assets/testimonial-avatar-3.png";
import wrapperHOC from "@Utils/wrapperHOC";

/**
 * Hero — Figma node 2141:4336.
 *
 * Centred two-line headline, the lede + blue pill under it, then the 1200px photo.
 *
 * The node also put a "University Partners" logo strip inside the hero (2141:4368).
 * It is gone — removed by request — which is why the hero now ends on the photo.
 *
 * The headline carries an overlapping three-avatar cluster between "Your" and
 * "audience" — sitting in front of the noun the faces illustrate. They are the SAME three illustrations the
 * Testimonials section uses, imported from `assets/testimonial-avatar-*.png` rather
 * than a second set: a page showing one trio of faces in the hero and a different
 * trio further down reads as stock art in both places.
 */
const AVATARS = [avatar1, avatar2, avatar3];

// Hero photo candidates, switchable from the floating control at the bottom of
// the page so the shot can be compared in place before one is committed to.
// Same review aid as the Career hero. Desk is the photo the page shipped with.
const HERO_OPTIONS = [
  {
    id: "courtyard",
    label: "Courtyard",
    src: heroCourtyardImg,
    alt: "Students talking around a table in a sunny courtyard outside their residence",
  },
  {
    id: "shared-room",
    label: "Shared room",
    src: heroSharedRoomImg,
    alt: "Three students chatting in a bright shared room with a window onto the campus",
  },
  {
    id: "living-room",
    label: "Living room",
    src: heroLivingRoomImg,
    alt: "Four students with laptops relaxing in a sunlit living room overlooking the city",
  },
  {
    id: "dusk",
    label: "Dusk",
    src: heroDuskImg,
    alt: "Two students studying in their room at dusk, one on the bed and one at the desk",
  },
  {
    id: "desk",
    label: "Desk",
    src: heroDeskImg,
    alt: "A student working at a desk in their room, with a laptop, notes and a shelf of books behind them",
  },
  {
    id: "campus-window",
    label: "Campus window",
    src: heroCampusWindowImg,
    alt: "A student taking notes at a long desk in a sunlit room, with birch trees and the campus outside the window",
  },
  {
    id: "brick-studio",
    label: "Brick studio",
    src: heroBrickStudioImg,
    alt: "A student writing at a window desk in a brick-walled studio room overlooking the residence courtyard",
  },
  {
    id: "townhouse",
    label: "Townhouse",
    src: heroTownhouseImg,
    alt: "A student reading at a round table by the sash windows of a period townhouse room",
  },
  {
    id: "bay-window",
    label: "Bay window",
    src: heroBayWindowImg,
    alt: "A student reading at a table in a sunlit room with a bay window onto a garden square",
  },
  {
    id: "leaf-sketch",
    label: "Leaf sketch",
    src: heroLeafSketchImg,
    alt: "A student sketching a leaf from a botany book at her desk, with the campus quad through the window",
  },
  {
    id: "attic-loft",
    label: "Attic loft",
    src: heroAtticLoftImg,
    alt: "A student taking notes at a round table in a sunlit attic room overlooking London rooftops",
  },
  {
    id: "blue-table",
    label: "Blue table",
    src: heroBlueTableImg,
    alt: "A student reading at a blue drop-leaf table in a bay window looking onto a garden",
  },
  {
    id: "sketchbook",
    label: "Sketchbook",
    src: heroSketchbookImg,
    alt: "A student drawing in a sketchbook at a long wooden desk in a brick-walled studio by tall windows",
  },
];
// Distance (px) over which the hero image eases from full-bleed to contained.
// Same value as the About Us hero, so the two pages scroll identically.
const SHRINK_DISTANCE = 420;

const Hero = () => {
  const [heroOption, setHeroOption] = useState(0);
  const mediaRef = useRef<HTMLDivElement>(null);

  // Hero image: starts full-bleed (edge-to-edge) and eases to its contained,
  // rounded size as the user scrolls down the first ~420px. Driven by a CSS
  // variable so the interpolation lives in CSS; rAF-throttled for smoothness.
  // Ported from AboutUsV2's Hero — same effect, this page's own column width.
  useEffect(() => {
    const node = mediaRef.current;
    if (!node) return undefined;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.style.setProperty("--shrink", "1");
      return undefined;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / SHRINK_DISTANCE));
      node.style.setProperty("--shrink", String(progress));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    // The header watches for this attribute to know when the hero is half past,
    // which is when its CTA appears in the bar. Same trick as the About Us
    // navbar's data-nav-theme sections.
    <section className={styles.hero} data-pwu-hero>
      <div className={styles.heroRow}>
        <Reveal as="h1" className={styles.title}>
          Your{" "}
          {/* Before the noun, not after the sentence. aria-hidden, and the headline
              reads correctly without it: the faces illustrate "audience", they do not
              add a word to the sentence. */}
          <span className={styles.avatars} aria-hidden="true">
            {AVATARS.map((src, i) => (
              <Image
                src={src}
                alt=""
                // eslint-disable-next-line react/no-array-index-key
                key={i}
                className={styles.avatar}
                width={44}
                height={44}
                isNotLazy
              />
            ))}
          </span>{" "}
          audience.
          <br />
          Our global housing network.
        </Reveal>

        <Reveal className={styles.lede} delay={120}>
          <p className={styles.subtitle}>
            Make the most out of this partnership and avail the benefits
          </p>
          {/* Figma labels this pill "List on amber", which is the List With Us
              call to action — this page is aimed at agents and partners, and its
              own closing card says "Partner with us". All three pills match. */}
          <CustomLink href="/" className={styles.cta} dataTestId="partner-with-us-hero-cta">
            Partner with us
          </CustomLink>
        </Reveal>
      </div>

      <div ref={mediaRef} className={styles.photo}>
        <Image
          key={HERO_OPTIONS[heroOption].id}
          src={HERO_OPTIONS[heroOption].src}
          alt={HERO_OPTIONS[heroOption].alt}
          className={styles.photoImage}
          width="100%"
          height="100%"
          isEagerLoad
        />
      </div>

      {/* Deliberately low-contrast: a review aid that sits over the page
          without competing with it. Comes up to full opacity on hover/focus. */}
      <div className={styles.switch} role="group" aria-label="Hero image option">
        {HERO_OPTIONS.map((option, index) => (
          <button
            key={option.id}
            type="button"
            className={`${styles.switchOption} ${index === heroOption ? styles.switchOptionActive : ""}`}
            aria-pressed={index === heroOption}
            onClick={() => setHeroOption(index)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </section>
  );
};

export default wrapperHOC(Hero, {
  componentName: "Hero-PartnerWithUs",
  showForChina: true,
});
