import { Btn } from "@/components/ui/btn";

export default function NotFound() {
  return (
    <section className="wrap" data-tone="canvas" style={{ paddingTop: "clamp(150px, 16vw, 220px)", paddingBottom: "clamp(60px, 8vw, 120px)", display: "grid", gap: 28, justifyItems: "start" }}>
      <p className="eyebrow">404</p>
      <h1 className="display" style={{ fontSize: "clamp(3rem, 9vw, 8rem)", lineHeight: 0.9 }}>
        This page
        <br />
        <span style={{ color: "var(--pine)" }}>sold out.</span>
      </h1>
      <p className="muted" style={{ maxWidth: "30em", fontSize: 18 }}>
        The link may be old or mistyped. The work, though, is all still here.
      </p>
      <Btn href="/">Back to the homepage</Btn>
    </section>
  );
}
