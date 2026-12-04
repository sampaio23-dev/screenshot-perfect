import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Plus,
  Activity,
  Box,
  Eye,
  Flag,
  Gauge,
  Layers3,
  Maximize,
  Minimize,
  Radio,
  Users,
  Wind,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { adjacentSection, briefing, pillars, sections } from "@/components/presentation/content";
import {
  SimulatorVisual,
  StartLights,
  Telemetry,
  TrackComparison,
} from "@/components/presentation/visuals";
import { Scene3D } from "@/components/presentation/scene3d";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VR in Formula 1 — Beyond the Physical" },
      {
        name: "description",
        content:
          "An interactive exploration of Formula 1 simulators, virtual aerodynamics, pit crew training, and immersive broadcast technology.",
      },
      { property: "og:title", content: "VR in Formula 1 — Beyond the Physical" },
      {
        property: "og:description",
        content:
          "Engineered in the virtual. Proven on the track. Discover the technology shaping modern Formula 1.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navLabels = ["Overview", "Applications", "Digital twin", "In depth", "The next lap"];
const pillarIcons = [Gauge, Wind, Users, Radio];

function Index() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [presenting, setPresenting] = useState(false);
  const activeRef = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const selectedPillar = selected === null ? undefined : pillars[selected];

  const jump = (index: number) => {
    const id = sections[index];
    if (!id) return;
    activeRef.current = index;
    setActive(index);
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "start",
      });
    window.history.replaceState(null, "", `#${id}`);
  };

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
    const updateActive = () => {
      let current = 0;
      sections.forEach((id, index) => {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top < window.innerHeight * 0.42)
          current = index;
      });
      activeRef.current = current;
      setActive(current);
    };
    const depth = () => {
      const h = window.innerHeight;
      document.querySelectorAll<HTMLElement>("main > section, main > .page-shell").forEach((el) => {
        const r = el.getBoundingClientRect();
        const enter = Math.min(1, Math.max(0, (h - r.top) / (h * 0.7)));
        const exit = Math.min(1, Math.max(0, (h * 0.3 - r.bottom) / (h * 0.3)));
        el.style.setProperty("--enter", enter.toFixed(3));
        el.style.setProperty("--exit", exit.toFixed(3));
      });
      document.documentElement.style.setProperty("--scroll", String(window.scrollY));
    };
    const onScroll = () => {
      updateActive();
      requestAnimationFrame(depth);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", depth);
    updateActive();
    depth();
    return () => {
      revealObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", depth);
    };
  }, []);

  useEffect(() => {
    const keyboard = (event: KeyboardEvent) => {
      if (
        selected !== null ||
        (event.target instanceof HTMLElement &&
          event.target.closest("input, textarea, select, [contenteditable=true], [role=dialog]"))
      )
        return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        jump(adjacentSection(activeRef.current, event.key === "ArrowDown" ? 1 : -1));
      }
    };
    const fullscreen = () => setPresenting(Boolean(document.fullscreenElement));
    window.addEventListener("keydown", keyboard);
    document.addEventListener("fullscreenchange", fullscreen);
    return () => {
      window.removeEventListener("keydown", keyboard);
      document.removeEventListener("fullscreenchange", fullscreen);
    };
  }, [selected]);

  const togglePresentation = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setPresenting(false);
    }
  };

  return (
    <div
      className={presenting ? "presentation-active" : ""}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        if (
          touch &&
          selected === null &&
          !(event.target as HTMLElement).closest(".track-comparison")
        )
          touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={(event) => {
        const touch = event.changedTouches[0];
        const start = touchStart.current;
        touchStart.current = null;
        if (
          touch &&
          start &&
          Math.abs(touch.clientX - start.x) > 70 &&
          Math.abs(touch.clientY - start.y) < 60
        )
          jump(adjacentSection(activeRef.current, touch.clientX < start.x ? 1 : -1));
      }}
    >
      <Scene3D />
      <StartLights />
      <header className="site-header">
        <div className="page-shell header-inner">
          <a href="#overview" className="wordmark" aria-label="VR in Formula 1, overview">
            VR
            <span className="brand-slash" />
            <span className="brand-box">F1</span>
          </a>
          <nav className="header-nav" aria-label="Presentation sections">
            {sections.map((id, index) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === index ? "active" : ""}
                onClick={(event) => {
                  event.preventDefault();
                  jump(index);
                }}
              >
                {navLabels[index]}
              </a>
            ))}
          </nav>
          <Button variant="telemetry" className="header-present" onClick={togglePresentation}>
            {presenting ? <Minimize /> : <Maximize />}
            {presenting ? "Exit presentation" : "Present"}
          </Button>
        </div>
      </header>
      <main>
        <section id="overview" className="hero page-shell" aria-label="Overview">
          <div className="section-kicker mono">
            <span>
              <i className="kicker-dot" />
              BEYOND THE PHYSICAL
            </span>
            <span className="kicker-end">FORMULA 1 / TECHNOLOGY SERIES</span>
          </div>
          <div className="hero-grid">
            <div className="hero-visual-wrap">
              <SimulatorVisual />
              <div className="image-caption mono">
                <span>FIG. 01 — DRIVER-IN-THE-LOOP SIMULATION</span>
                <span>CONCEPT VISUAL</span>
              </div>
            </div>
            <div className="hero-copy">
              <div className="eyebrow mono">
                <Zap />
                THE NEXT FRONTIER OF RACING
              </div>
              <h1>
                <span>VIRTUAL</span>
                <span className="outline-title">REALITY</span>
                <span>IN FORMULA 1</span>
              </h1>
              <p>
                Before the lights go out, the race is already underway. Inside the virtual world
                shaping modern Formula 1.
              </p>
              <div className="hero-actions">
                <Button variant="racing" onClick={() => jump(1)}>
                  Start presentation
                  <ArrowUpRight />
                </Button>
                <span className="mono">
                  ENGINEERING.
                  <br />
                  WITHOUT LIMITS.
                </span>
              </div>
            </div>
          </div>
          <div className="hero-baseline">
            <span className="mono">ENGINEERED IN THE VIRTUAL. PROVEN ON THE TRACK.</span>
            <a href="#applications" className="mono">
              EXPLORE THE TECHNOLOGY
              <ArrowDown />
            </a>
          </div>
        </section>
        <div className="page-shell">
          <Telemetry />
        </div>
        <section id="applications" className="carbon-section" aria-label="Core VR applications">
          <div className="page-shell">
            <div className="section-kicker mono">
              <span>
                <i className="kicker-dot" />
                01 / THE APPLICATIONS
              </span>
              <span>FOUR PILLARS. ONE COMPETITIVE EDGE.</span>
            </div>
            <div className="section-heading reveal">
              <h2>
                NOT A GAME.
                <br />
                <em>A GAME CHANGER.</em>
              </h2>
              <p>
                From the first virtual lap to the final broadcast frame, simulation changes how
                Formula 1 prepares, builds, and connects.
              </p>
            </div>
            <div className="pillar-grid reveal">
              {pillars.map((pillar, index) => {
                const Icon = pillarIcons[index] ?? Box;
                return (
                  <Button
                    key={pillar.number}
                    variant="telemetry"
                    className="pillar-card"
                    onClick={() => setSelected(index)}
                    aria-label={`Explore ${pillar.title}`}
                  >
                    <div className="pillar-top">
                      <span className="pillar-number">{pillar.number} /</span>
                      <span className="mono">{pillar.category}</span>
                    </div>
                    <div className="pillar-icon">
                      <Icon />
                    </div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                    <div className="pillar-bottom">
                      <span className="mono">EXPLORE APPLICATION</span>
                      <ArrowUpRight />
                    </div>
                  </Button>
                );
              })}
            </div>
            <div className="section-footnote">
              <span className="mono">
                THE VIRTUAL WORLD DOESN’T REPLACE THE REAL ONE. IT MAKES IT BETTER.
              </span>
              <Layers3 />
            </div>
          </div>
        </section>
        <section
          id="digital-twin"
          className="comparison-section page-shell"
          aria-label="Track and digital twin comparison"
        >
          <div className="section-kicker mono">
            <span>
              <i className="kicker-dot" />
              02 / TWO REALITIES
            </span>
            <span className="kicker-end">PHYSICAL × DIGITAL</span>
          </div>
          <div className="section-heading reveal">
            <h2>
              ONE TRACK.
              <br />
              INFINITE POSSIBILITIES.
            </h2>
            <p>
              On asphalt, every lap has a cost. In a digital twin, every variable becomes an
              opportunity.
            </p>
          </div>
          <div className="reveal">
            <TrackComparison />
          </div>
          <div className="comparison-benefits reveal">
            <div>
              <span className="mono">01 /</span>
              <div>
                <h3>The physical benchmark</h3>
                <p>
                  Real grip, real weather, real forces. Essential validation, constrained by testing
                  rules and track availability.
                </p>
              </div>
            </div>
            <div>
              <span className="mono">02 /</span>
              <div>
                <h3>The virtual advantage</h3>
                <p>
                  Repeatable scenarios, rapid setup changes, and CFD-informed inspection. Test
                  possibilities before committing to carbon.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="briefing" className="carbon-section" aria-label="In-depth guide">
          <div className="page-shell">
            <div className="section-kicker mono">
              <span>
                <i className="kicker-dot" />
                03 / IN DEPTH
              </span>
              <span>BEYOND THE COCKPIT</span>
            </div>
            <div className="section-heading reveal">
              <h2>
                BEYOND THE
                <br />
                <em>COCKPIT.</em>
              </h2>
              <p>
                The full story, from what VR is to where it is heading. Open any topic to read more.
              </p>
            </div>
            <div className="briefing-list reveal">
              {briefing.map((topic) => (
                <details key={topic.number} className="briefing-item">
                  <summary>
                    <span className="mono">{topic.number} /</span>
                    <span className="briefing-head">
                      <strong>{topic.title}</strong>
                      <span>{topic.summary}</span>
                    </span>
                    <Plus className="briefing-toggle" />
                  </summary>
                  <div className="briefing-body">
                    {topic.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section
          id="next-lap"
          className="future-section page-shell"
          aria-label="Limitations and future outlook"
        >
          <div className="section-kicker mono">
            <span>
              <i className="kicker-dot" />
              04 / THE NEXT LAP
            </span>
            <span className="kicker-end">THE LIMITS. THE POSSIBILITIES.</span>
          </div>
          <div className="future-layout reveal">
            <div className="future-heading">
              <h2>
                VIRTUAL IS POWERFUL.
                <br />
                REAL IS IRREPLACEABLE.
              </h2>
              <p>
                The most advanced simulator still has a finish line. The future is about closing the
                gap—not pretending it doesn’t exist.
              </p>
            </div>
            <div>
              <article className="future-item">
                <Activity />
                <div>
                  <span className="mono">THE PHYSICAL GAP</span>
                  <h3>You can’t simulate the full force.</h3>
                  <p>
                    Motion platforms deliver cues, not sustained 5G loads. Heat, vibration and
                    physical fatigue remain real-world challenges. Simulation is preparation—not
                    substitution.
                  </p>
                </div>
              </article>
              <article className="future-item">
                <Eye />
                <div>
                  <span className="mono">THE NEXT INPUT</span>
                  <h3>Eye-tracking. A deeper feedback loop.</h3>
                  <p>
                    Gaze and attention data can reveal how a circuit is read, helping engineers
                    refine visual cues and understand cognitive load.
                  </p>
                </div>
              </article>
              <article className="future-item">
                <Flag />
                <div>
                  <span className="mono">THE NEXT INTELLIGENCE</span>
                  <h3>AI meets the digital twin.</h3>
                  <p>
                    Adaptive scenarios and AI-assisted analysis could accelerate setup exploration,
                    while engineers retain the judgment—and the final call.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <footer className="page-shell">
        <div className="footer-panel">
          <div className="footer-main">
            <div className="footer-title">
              THE NEXT ADVANTAGE
              <br />
              STARTS <span>BEFORE THE GRID.</span>
            </div>
            <nav className="footer-links" aria-label="Quick section jumps">
              {sections.map((id, index) => (
                <a href={`#${id}`} key={id}>
                  {navLabels[index]}
                </a>
              ))}
            </nav>
          </div>
          <div className="footer-meta">
            <span className="mono">VR / F1 — AN EXPLORATION OF ENGINEERING & POSSIBILITY</span>
            <a href="#overview" className="mono">
              BACK TO THE GRID
              <ArrowUp />
            </a>
          </div>
        </div>
      </footer>
      <nav className="section-progress" aria-label="Section progress">
        {sections.map((id, index) => (
          <a
            key={id}
            href={`#${id}`}
            aria-label={navLabels[index]}
            aria-current={active === index ? "location" : undefined}
            className={active === index ? "active" : ""}
          />
        ))}
      </nav>
      <Dialog
        open={selectedPillar !== undefined}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="detail-dialog">
          {selectedPillar && (
            <>
              <DialogHeader>
                <span className="dialog-kicker mono">
                  {selectedPillar.number} / {selectedPillar.category}
                </span>
                <DialogTitle className="dialog-title">{selectedPillar.title}</DialogTitle>
                <DialogDescription className="dialog-subtitle">
                  {selectedPillar.subtitle}
                </DialogDescription>
              </DialogHeader>
              <div className="dialog-body">
                <h3>{selectedPillar.heading}</h3>
                {selectedPillar.details.map((detail) => (
                  <p key={detail}>{detail}</p>
                ))}
              </div>
              <div className="dialog-takeaway">{selectedPillar.takeaway}</div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
