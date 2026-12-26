import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
const shapes = ["Trefoil", "Twisted loop", "Hypercube"];
export default function Sculpture() {
  const [shape, setShape] = useState(0);
  const [paused, stop] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const mount = useRef(null),
    engine = useRef(null);
  useEffect(() => {
    let active = true;
    const element = mount.current;
    if (
      import.meta.env.MODE !== "webview" &&
      element.getContext("webgl2", {
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true,
      })
    ) {
      import("./sculpt.js")
        .then(({ sculpt }) => {
          if (!active) return;
          engine.current = sculpt(element);
          engine.current.select(Number(element.dataset.shape));
          engine.current.pause(element.dataset.paused === "true");
        })
        .catch(() => (element.hidden = true));
    } else element.hidden = true;
    return () => {
      active = false;
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);
  useEffect(() => engine.current?.select(shape), [shape]);
  useEffect(() => engine.current?.pause(paused), [paused]);
  return (
    <div className="object">
      <div className="cast" />
      <canvas
        ref={mount}
        data-shape={shape}
        data-paused={paused}
        aria-label={shapes[shape] + " · drag to rotate"}
      />
      <img src={"/form-" + shape + ".webp"} alt={shapes[shape]} />
      <div className="shapeTools">
        <button
          aria-label="Previous shape"
          onClick={() => setShape((shape + 2) % 3)}
        >
          <ArrowLeft />
        </button>
        <span>0{shape + 1} / 03</span>
        <button
          aria-label="Next shape"
          onClick={() => setShape((shape + 1) % 3)}
        >
          <ArrowRight />
        </button>
        <button
          aria-label={paused ? "Play motion" : "Pause motion"}
          onClick={() => stop(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
    </div>
  );
}
