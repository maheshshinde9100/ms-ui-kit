import { useId } from "react";

export function DepthButton({
  children,
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button type={type} className={"ms-press " + className} {...props}>
      {children}
    </button>
  );
}

export function DepthSwitch({ label = "Enable", ...props }) {
  return (
    <label className="ms-toggle">
      <input type="checkbox" role="switch" aria-label={label} {...props} />
      <span />
    </label>
  );
}

export function ProgressRing({ value = 72, label = "Progress" }) {
  const id = useId(),
    percent = Math.min(100, Math.max(0, value));
  return (
    <div
      className="ms-ring"
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
    >
      <svg viewBox="0 0 120 120">
        <defs>
          <linearGradient id={id} x2="1" y2="1">
            <stop stopColor="#f64b00" />
            <stop offset="1" stopColor="#ffa360" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="50" stroke="#353532" />
        <circle
          cx="60"
          cy="60"
          r="50"
          pathLength="100"
          stroke={"url(#" + id + ")"}
          strokeDasharray={percent + " 100"}
          strokeLinecap="round"
        />
      </svg>
      <strong>
        {percent}
        <small>%</small>
      </strong>
    </div>
  );
}

export function DepthSlider({ label = "Volume", ...props }) {
  return (
    <input type="range" aria-label={label} className="ms-slider" {...props} />
  );
}

export function Keycap({ children, ...props }) {
  return (
    <button type="button" className="ms-key" {...props}>
      {children}
    </button>
  );
}

export function LayerStack({ label = "Layers" }) {
  return (
    <div className="ms-stack" role="img" aria-label={label}>
      <div>
        <i />
        <i />
        <i>
          <svg
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinejoin="round"
          >
            <path d="M50 8 91 31V70L50 93 9 70V31Z M9 31 50 54 91 31 M50 54V93 M30 20 71 43" />
          </svg>
        </i>
      </div>
    </div>
  );
}
