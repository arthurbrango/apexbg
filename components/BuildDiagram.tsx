import { AnimatedLine } from "@/components/AnimatedLine";

export function BuildDiagram({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`build-diagram${compact ? " build-diagram--compact" : ""}`} aria-label="A connected business buildout from fit through launch and ownership">
      <div className="build-diagram__header">
        <span>YOUR BUSINESS / BUILD MAP</span>
        <span>01—04</span>
      </div>
      <div className="build-diagram__core">
        <span className="build-diagram__label">OWNERSHIP</span>
        <strong>Built around<br />your fit.</strong>
        <div className="build-diagram__orbit" aria-hidden="true" />
      </div>
      <div className="build-diagram__steps">
        <span><i>01</i>Fit</span>
        <span><i>02</i>Build</span>
        <span><i>03</i>Launch</span>
        <span><i>04</i>Operate</span>
      </div>
      <AnimatedLine className="build-diagram__line" variant="arc" color="orange" />
    </div>
  );
}
