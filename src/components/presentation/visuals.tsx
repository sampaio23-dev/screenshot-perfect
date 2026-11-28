import { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, Crosshair, RotateCcw, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import simulator from "@/assets/f1-simulator.png.asset.json";
import track from "@/assets/f1-track.png.asset.json";
import digital from "@/assets/f1-digital.png.asset.json";
import { metrics } from "./content";

export function StartLights() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 1500);
    return () => window.clearTimeout(timer);
  }, []);
  return visible ? (
    <div className="start-lights" aria-label="Formula 1 start sequence">
      <div className="gantry">
        {[0, 1, 2, 3, 4].map((light) => (
          <span key={light} className={`start-light light-${light}`} />
        ))}
      </div>
      <span className="mono">SYSTEM INITIALIZING</span>
    </div>
  ) : null;
}

export function SimulatorVisual() {
  const [mode, setMode] = useState("cockpit");
  const imageRef = useRef<HTMLImageElement>(null);
  const reset = () => {
    if (imageRef.current) imageRef.current.style.transform = "scale(1.04)";
  };
  return (
    <div
      className={`simulator-visual ${mode === "aero" ? "aero-mode" : ""}`}
      onPointerMove={(event) => {
        if (
          event.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
        const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 8;
        if (imageRef.current)
          imageRef.current.style.transform = `scale(1.08) translate(${x}px, ${y}px)`;
      }}
      onPointerLeave={reset}
    >
      <img
        ref={imageRef}
        src={simulator.url}
        alt="Carbon-fiber Formula 1 simulator cockpit with a wraparound virtual circuit display"
      />
      <div className="visual-grid" />
      <div className="visual-top">
        <span className="live-label mono">
          <i />
          {mode === "aero" ? "AERO INSPECTION" : "SIMULATION ACTIVE"}
        </span>
        <span className="mono">DiL / 01</span>
      </div>
      <div className="target-mark">
        <Crosshair />
        <span className="mono">
          {mode === "aero" ? "CARBON / SURFACE MESH" : "HUMAN × MACHINE"}
        </span>
      </div>
      <div className="visual-bottom">
        <div className="view-switch">
          <Button
            variant="telemetry"
            size="sm"
            aria-pressed={mode === "cockpit"}
            onClick={() => setMode("cockpit")}
          >
            <Crosshair />
            Cockpit
          </Button>
          <Button
            variant="telemetry"
            size="sm"
            aria-pressed={mode === "aero"}
            onClick={() => setMode("aero")}
          >
            <ScanLine />
            Aero view
          </Button>
        </div>
        <Button
          variant="telemetry"
          size="icon"
          aria-label="Reset simulator view"
          title="Reset view"
          onClick={() => {
            setMode("cockpit");
            reset();
          }}
        >
          <RotateCcw />
        </Button>
      </div>
    </div>
  );
}

export function Telemetry() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setProgress(1);
          return;
        }
        const start = performance.now();
        const tick = (time: number) => {
          const p = Math.min((time - start) / 1200, 1);
          setProgress(1 - Math.pow(1 - p, 3));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="telemetry-strip" ref={ref}>
      {metrics.map((metric) => (
        <div className="metric" key={metric.label}>
          <div className="metric-value">
            {(metric.value * progress).toFixed(metric.decimals)}
            <span>{metric.suffix}</span>
          </div>
          <div className="mono metric-label">{metric.label}</div>
          <p>{metric.detail}</p>
        </div>
      ))}
    </div>
  );
}

export function TrackComparison() {
  const [position, setPosition] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const update = (clientX: number) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (bounds)
      setPosition(Math.min(98, Math.max(2, ((clientX - bounds.left) / bounds.width) * 100)));
  };
  return (
    <div
      className="track-comparison"
      ref={ref}
      onPointerDown={(event) => {
        if ((event.target as HTMLElement).closest("input")) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        update(event.clientX);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) update(event.clientX);
      }}
    >
      <img
        className="track-image"
        src={digital.url}
        alt="Matching circuit represented as a wireframe CFD digital twin"
      />
      <div className="physical-layer" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <img
          className="track-image"
          src={track.url}
          alt="Physical racing circuit with red-and-white curbs"
        />
      </div>
      <span className="comparison-tag physical-tag mono">01 / PHYSICAL TRACK</span>
      <span className="comparison-tag virtual-tag mono">02 / DIGITAL TWIN</span>
      <div className="comparison-divider" style={{ left: `${position}%` }}>
        <span>
          <ArrowLeftRight />
        </span>
      </div>
      <input
        type="range"
        min="2"
        max="98"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Physical track versus digital twin comparison"
        className="comparison-range"
      />
      <div className="comparison-caption mono">SAME CIRCUIT. TWO REALITIES.</div>
    </div>
  );
}
