import { useState, useEffect } from "react";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Minus,
  Plus,
  Power,
  RotateCcw,
  Delete,
  Fan,
  Lock,
  Unlock,
} from "lucide-react";

function useValue(initial, onChange) {
  const [value, set] = useState(initial);
  return [
    value,
    (next) => {
      set(next);
      onChange?.(next);
    },
  ];
}
function Scale({ value = 0, count = 41, span = 270 }) {
  return Array.from({ length: count }, (_, i) => (
    <i
      key={i}
      style={{ "--angle": (i / (count - 1) - 0.5) * span + "deg" }}
      data-major={i % 5 === 0}
      data-lit={i / (count - 1) <= value}
    />
  ));
}
export function RotaryKnob({ label = "Gain", defaultValue = 65, onChange }) {
  const [value, set] = useValue(defaultValue, onChange);
  function turn(e) {
    const r = e.target.getBoundingClientRect();
    const a = Math.atan2(
      e.clientX - r.left - r.width / 2,
      r.top + r.height / 2 - e.clientY,
    );
    set(
      Math.max(0, Math.min(100, Math.round(50 + (a * 100) / (1.5 * Math.PI)))),
    );
  }
  return (
    <div className="ms-dial">
      <Scale value={value / 100} />
      <div className="ms-metal">
        <b style={{ transform: "rotate(" + (value - 50) * 2.7 + "deg)" }} />
      </div>
      <input
        type="range"
        aria-label={label}
        value={value}
        onChange={(e) => set(+e.target.value)}
        onPointerDown={(e) => {
          e.preventDefault();
          e.target.focus({ preventScroll: true });
          e.target.setPointerCapture(e.pointerId);
          turn(e);
        }}
        onPointerMove={(e) => {
          if (e.target.hasPointerCapture(e.pointerId)) turn(e);
        }}
      />
    </div>
  );
}
function useClock(running = true) {
  const [now, tick] = useState(() => Date.now());
  useEffect(() => {
    if (!running) return;
    const id = setInterval(
      () => tick(Date.now()),
      running === true ? 1000 : 200,
    );
    return () => clearInterval(id);
  }, [running]);
  return new Date(now);
}
function Digits({ values }) {
  return (
    <div className="ms-digits">
      {values.map((n, i) => (
        <span key={i}>
          <b key={n}>{String(n).padStart(2, "0")}</b>
        </span>
      ))}
    </div>
  );
}
export function FlipClock() {
  const date = useClock();
  return (
    <Digits values={[date.getHours(), date.getMinutes(), date.getSeconds()]} />
  );
}
export function RockerSwitch({ defaultOn = true, label = "Power", onChange }) {
  const [on, set] = useValue(defaultOn, onChange);
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={on}
      className="ms-rocker"
      onClick={() => set(!on)}
    >
      <span>
        <i />O
      </span>
    </button>
  );
}
export function AudioMixer({ onChange }) {
  const [values, set] = useValue([32, 74, 48, 83, 56], onChange);
  return (
    <div className="ms-mixer">
      {values.map((v, i) => (
        <input
          type="range"
          key={i}
          aria-label={"Channel " + (i + 1)}
          value={v}
          onChange={(e) =>
            set(values.map((n, j) => (i === j ? +e.target.value : n)))
          }
        />
      ))}
    </div>
  );
}
function Key({ children, onClick, label, active, disabled }) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={label}
      className="ms-cap"
      data-active={active}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
export function StepCounter({ defaultValue = 8, min = 0, max = 99, onChange }) {
  const [n, set] = useValue(defaultValue, onChange);
  return (
    <div className="ms-rack">
      <Key disabled={n <= min} label="Decrease" onClick={() => set(n - 1)}>
        <Minus />
      </Key>
      <output>{n}</output>
      <Key disabled={n >= max} label="Increase" onClick={() => set(n + 1)}>
        <Plus />
      </Key>
    </div>
  );
}
export function SegmentControl({
  options = ["Day", "Week", "Month"],
  onChange,
}) {
  const [selected, set] = useValue(options[0], onChange);
  return (
    <div className="ms-rack">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={selected === option}
          className="ms-cap"
          data-active={selected === option}
          onClick={() => set(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
export function AnalogMeter({ value = 64, label = "Signal" }) {
  return (
    <div
      className="ms-vu"
      role="meter"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <Scale count={31} span={110} value={0.8} />
      <strong>{label}</strong>
      <b style={{ transform: "rotate(" + (value - 50) * 1.1 + "deg)" }} />
    </div>
  );
}
export function Transport({ onChange }) {
  const [playing, set] = useState(false);
  return (
    <div className="ms-rack">
      <Key label="Previous" onClick={() => onChange?.("previous")}>
        <SkipBack />
      </Key>
      <Key
        label={playing ? "Pause" : "Play"}
        active
        onClick={() => {
          set(!playing);
          onChange?.(playing ? "pause" : "play");
        }}
      >
        {playing ? <Pause /> : <Play />}
      </Key>
      <Key label="Next" onClick={() => onChange?.("next")}>
        <SkipForward />
      </Key>
    </div>
  );
}
export function PinPad({ onComplete }) {
  const [pin, set] = useState("");
  return (
    <div className="ms-pin">
      <output>{"●".repeat(pin.length) + "○".repeat(4 - pin.length)}</output>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, "C", 0, "Backspace"].map((n) => (
        <Key
          key={n}
          label={String(n)}
          onClick={() => {
            const next =
              n === "C"
                ? ""
                : n === "Backspace"
                  ? pin.slice(0, -1)
                  : (pin.length === 4 ? "" : pin) + n;
            set(next);
            if (next.length === 4) onComplete?.(next);
          }}
        >
          {n === "Backspace" ? <Delete /> : n}
        </Key>
      ))}
    </div>
  );
}
export function Compass({ defaultValue = 32, onChange }) {
  const [v, set] = useValue(defaultValue, onChange);
  return (
    <div className="ms-compass">
      <Scale count={61} span={360} />
      <small>N</small>
      <b style={{ transform: "rotate(" + v + "deg)" }} />
      <input
        type="range"
        aria-label="Bearing"
        max={359}
        value={v}
        onChange={(e) => set(+e.target.value)}
      />
    </div>
  );
}
export function BatteryGauge({ value = 70 }) {
  return (
    <div
      className="ms-battery"
      role="meter"
      aria-label="Battery level"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {Array.from({ length: 10 }, (_, i) => (
        <i key={i} data-on={i * 10 < value} />
      ))}
    </div>
  );
}
export function Stopwatch() {
  const [start, run] = useState(0),
    [elapsed, save] = useState(0);
  const now = useClock(start);
  const seconds = Math.floor(
    (elapsed + (start ? Math.max(0, +now - start) : 0)) / 1000,
  );
  return (
    <div className="ms-rack">
      <Digits values={[Math.floor(seconds / 60), seconds % 60]} />
      <Key
        active
        label={start ? "Stop" : "Start"}
        onClick={() => {
          if (start) save(elapsed + Date.now() - start);
          run(start ? 0 : Date.now());
        }}
      >
        {start ? <Pause /> : <Play />}
      </Key>
      <Key
        label="Reset"
        onClick={() => {
          run(0);
          save(0);
        }}
      >
        <RotateCcw />
      </Key>
    </div>
  );
}
export function SpringPad({ onPress, label = "Trigger" }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="ms-pad"
      onClick={onPress}
    >
      <span />
    </button>
  );
}
export function TapeMeasure({ defaultValue = 48, onChange }) {
  const [v, set] = useValue(defaultValue, onChange);
  return (
    <div className="ms-tape">
      <output>{v} mm</output>
      <input
        type="range"
        aria-label="Millimetres"
        value={v}
        onChange={(e) => set(+e.target.value)}
      />
    </div>
  );
}
export function StatusLamp({ status = "ready" }) {
  return (
    <div className="ms-rack ms-lamps" role="img" aria-label={status}>
      {["error", "waiting", "ready"].map((s) => (
        <i key={s} data-on={status === s} />
      ))}
    </div>
  );
}
export function FanControl({ onChange }) {
  const [speed, set] = useValue(1, onChange);
  return (
    <div className="ms-rack">
      <Fan
        className="ms-fan"
        style={{
          animationDuration: 4 - speed + "s",
          animationPlayState: speed ? "running" : "paused",
        }}
      />
      {[0, 1, 2, 3].map((n) => (
        <Key
          key={n}
          active={speed === n}
          label={n ? "Speed " + n : "Off"}
          onClick={() => set(n)}
        >
          {n || <Power />}
        </Key>
      ))}
    </div>
  );
}
export function LevelMeter({ value = 68 }) {
  return (
    <div
      className="ms-level"
      role="meter"
      aria-label="Level"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {Array.from({ length: 24 }, (_, i) => (
        <i key={i} data-on={(i * 100) / 24 < value} />
      ))}
    </div>
  );
}
export function DialLock({ onChange }) {
  const [digits, set] = useValue([0, 0, 0], onChange);
  return (
    <div className="ms-rack">
      {digits.map((n, i) => (
        <Key
          key={i}
          label={"Digit " + (i + 1) + ": " + n}
          onClick={() =>
            set(digits.map((v, j) => (i === j ? (v + 1) % 10 : v)))
          }
        >
          <strong key={n}>{n}</strong>
        </Key>
      ))}
      {digits.every((v) => v === 0) ? <Unlock /> : <Lock />}
    </div>
  );
}
export function AnalogClock() {
  const now = useClock();
  return (
    <div className="ms-clock" role="img" aria-label={now.toLocaleTimeString()}>
      <Scale count={61} span={360} />
      {[
        now.getHours() * 30 + now.getMinutes() / 2,
        now.getMinutes() * 6,
        now.getSeconds() * 6,
      ].map((v, i) => (
        <b key={i} style={{ transform: "rotate(" + v + "deg)" }} />
      ))}
    </div>
  );
}
