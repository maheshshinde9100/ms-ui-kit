import { useEffect, useRef, useState } from "react";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import {
  Maximize2,
  Download,
  Search,
  LayoutGrid,
  List,
  Copy,
  Check,
  X,
  CodeXml,
  Package,
  Terminal,
  BookOpen,
  Plus,
  Sun,
  Moon,
} from "lucide-react";
import { UIProvider } from "./components";
import { useTheme } from "./context/ThemeContext";
import * as examples from "./examples";
import source from "./examples.jsx?raw";
import { catalog } from "./catalog";
import { version } from "../package.json";
import "@fontsource-variable/inter";

import Sculpture from "./Sculpture";
import "./studio.css";

const components = catalog(source.replaceAll("\r", ""));
const order = [
  "RotaryKnob",
  "DepthSwitch",
  "FlipClock",
  "AudioMixer",
  "Transport",
  "AnalogMeter",
  "RockerSwitch",
  "Keycap",
  "Compass",
  "StepCounter",
  "AnalogClock",
  "SpringPad",
];
components.sort(
  (a, b) =>
    (order.indexOf(a.name) + 1 || 100) - (order.indexOf(b.name) + 1 || 100),
);
const categories = [
  "All",
  "Inputs",
  "Actions",
  "Display",
  "Feedback",
  "Navigation",
  "Overlays",
];
const host = window.acquireVsCodeApi?.();
const archive = `https://raw.githubusercontent.com/maheshshinde9100/ms-ui-kit/main/public/releases/ms-ui-kit-${version}.tgz`;
const install = "npm install " + archive;
const repo = "https://github.com/maheshshinde9100/ms-ui-kit";
const extensionUrl = "/releases/ms-ui-kit-1.2.0.vsix";
const title = (name) =>
  name.replace(/([a-z])([A-Z])/g, "$1 $2").replace("OTPInput", "OTP Input");
function CopyButton({ value, label = "Copy code", compact = false }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      if (host) host.postMessage({ type: "copy", value });
      else await navigator.clipboard.writeText(value);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
    setTimeout(() => setStatus(""), 1800);
  }
  return (
    <button
      className={compact ? "tool" : "action"}
      aria-label={status || label}
      title={status || label}
      onClick={copy}
    >
      {status === "Copied" ? <Check /> : <Copy />}
      {!compact && (status || label)}
    </button>
  );
}
function Example({ item }) {
  const Preview = examples[item.name + "Example"];
  return (
    <div
      className={"stage demo-" + item.name}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || e.buttons) return;
        const el = e.currentTarget,
          r = el.getBoundingClientRect();
        el.style.setProperty(
          "--pitch",
          (0.5 - (e.clientY - r.top) / r.height) * 11 + "deg",
        );
        el.style.setProperty(
          "--yaw",
          ((e.clientX - r.left) / r.width - 0.5) * 14 + "deg",
        );
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--pitch");
        e.currentTarget.style.removeProperty("--yaw");
      }}
    >
      <div className="sample">
        <Preview />
      </div>
    </div>
  );
}
function Panel({ item, close }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => e.target === ref.current && close()}
    >
      <section>
        <header>
          <h2>
            {item.name
              ? title(item.name)
              : item.docs
                ? "Documentation"
                : "Install MS UI Kit"}
          </h2>
          <button aria-label="Close" className="tool" onClick={close}>
            <X />
          </button>
        </header>
        {item.name ? (
          <>
            <Example item={item} />
            <div className="codebar">
              <span>React · JSX</span>
              <CopyButton value={item.code} />
              {host && <Insert item={item} />}
            </div>
            <pre>{item.code}</pre>
            {["ThemeToggle", "Toast", "Navbar"].includes(item.name) && (
              <p>
                If you already use UIProvider, keep only the inner component.
              </p>
            )}
          </>
        ) : (
          <>
            <p>
              Install v{version} from the project archive in a React 18+
              project.
            </p>
            <div className="command">
              <Terminal />
              <code>{install}</code>
              <CopyButton
                compact
                value={install}
                label="Copy install command"
              />
            </div>
            {!host && (
              <p className="downloads">
                <a href={`/releases/ms-ui-kit-${version}.tgz`} download>
                  Download npm package
                </a>
                <a href={extensionUrl} download>
                  Download VS Code extension
                </a>
              </p>
            )}
            <p>Import the stylesheet once and add a component.</p>
            <pre>{starter}</pre>
            <CopyButton value={starter} />
            {item.docs && (
              <>
                <h3>Using the library</h3>
                <p>
                  Try a control in the gallery. Select its name to view the
                  working example and copy its source. The styles include the
                  required utilities. Add the dark class to your root element
                  for dark surfaces.
                </p>
                <p>
                  ThemeToggle and Toast require UIProvider around your app.
                  Navbar and Footer use React Router when available.
                </p>
                <h3>VS Code</h3>
                <p>
                  Place the cursor inside JSX, run “MS UI KIT: Insert Component”
                  and select Insert on a preview. The extension adds the example
                  and its imports to the active file.
                </p>
              </>
            )}
          </>
        )}
      </section>
    </dialog>
  );
}
const starter =
  'import { DepthButton } from "ms-ui-kit";\nimport "ms-ui-kit/styles.css";\n\nexport default function App() {\n  return <DepthButton>Continue</DepthButton>;\n}';
function Insert({ item }) {
  return (
    <button
      className="action"
      onClick={() => host.postMessage({ type: "insert", name: item.name })}
    >
      <Plus />
      Insert
    </button>
  );
}
function Studio() {
  const { theme, toggleTheme } = useTheme();
  const [query, search] = useState("");
  const [category, select] = useState("All");
  const [list, setList] = useState(false);
  const [panel, open] = useState(
    location.pathname === "/developer" ? { docs: true } : null,
  );
  const input = useRef(null);
  useEffect(() => {
    function shortcut(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !panel) {
        e.preventDefault();
        input.current.focus();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [panel]);
  const filtered = components.filter(
    (item) =>
      (category === "All" || category === item.category) &&
      (item.name + item.category)
        .toLowerCase()
        .includes(query.toLowerCase().replace(/\s/g, "")),
  );
  function reset() {
    select("All");
    search("");
    window.scrollTo({ top: 0 });
  }
  return (
    <div className={host ? "studio embedded" : "studio"}>
      <div className="top">
        <header className="wrap">
          <button className="brand" onClick={reset}>
            <span>
              <svg viewBox="0 0 40 32" fill="currentColor">
                <path d="M0 30 9 2h8L8 30zm11 0L20 2h8L19 30zm11 0L31 2h8L30 30z" />
              </svg>
            </span>
            MS UI Kit
          </button>
          <nav>
            <button className="current" onClick={reset}>
              Components
            </button>
            <button onClick={() => open({ docs: true })}>Docs</button>
            {!host && (
              <a
                href={extensionUrl}
                download
                title="Download VS Code extension"
              >
                VS Code <Download />
              </a>
            )}
          </nav>
          <div className="tools">
            {!host && (
              <a
                className="tool git"
                href={repo}
                aria-label="GitHub"
                target="_blank"
                rel="noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.16c-3.21.7-3.89-1.36-3.89-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.17 1.19a11 11 0 0 1 5.78 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.6.23 2.78.11 3.07.74.81 1.19 1.85 1.19 3.11 0 4.43-2.7 5.41-5.27 5.7.42.36.79 1.06.79 2.14v2.99c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .8Z" />
                </svg>
              </a>
            )}
            <button
              className="tool"
              aria-label="Toggle theme"
              onClick={toggleTheme}
            >
              {theme === "dark" ? <Sun /> : <Moon />}
            </button>
            <button className="action" onClick={() => open({})}>
              <Package />
              Install
            </button>
          </div>
        </header>
      </div>
      <main className="wrap">
        <div className="hero">
          {!host && <Sculpture />}
          <div className="intro">
            <div className="version">
              <i /> React UI Kit <span>/</span> v{version}
            </div>
            <h1>
              Components<span>.</span>
            </h1>
            <p>
              {components.length} interactive components for React. Try them,
              then copy the code.
            </p>
            <label className="find">
              <Search />
              <input
                ref={input}
                type="search"
                placeholder="Search components..."
                value={query}
                onChange={(e) => search(e.target.value)}
              />
              <kbd>Ctrl K</kbd>
            </label>
          </div>
        </div>
        <div className="filters">
          <div className="cats">
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={category === c}
                onClick={() => select(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="view">
            {[LayoutGrid, List].map((Icon, i) => (
              <button
                key={i}
                aria-label={i ? "List view" : "Grid view"}
                aria-pressed={list === !!i}
                onClick={() => setList(!!i)}
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>
        <div className={list ? "shelf rows" : "shelf"}>
          {filtered.map((item) => (
            <article key={item.name}>
              <button
                className="expand tool"
                aria-label={"Expand " + item.name}
                onClick={() => open(item)}
              >
                <Maximize2 />
              </button>
              <Example item={item} />
              <footer>
                <button onClick={() => open(item)}>{title(item.name)}</button>
                {host ? (
                  <Insert item={item} />
                ) : (
                  <>
                    <CopyButton
                      value={item.code}
                      label={"Copy " + item.name}
                      compact
                    />
                    <button
                      className="tool"
                      aria-label={"View " + item.name + " code"}
                      onClick={() => open(item)}
                    >
                      <CodeXml />
                    </button>
                  </>
                )}
              </footer>
            </article>
          ))}
        </div>
        {!filtered.length && (
          <div className="empty">
            No matching components.{" "}
            <button onClick={reset}>Clear filters</button>
          </div>
        )}
        <div className="end">
          MS UI Kit · v{version}
          <button onClick={() => open({ docs: true })}>
            <BookOpen /> Documentation
          </button>
        </div>
      </main>
      {panel && <Panel item={panel} close={() => open(null)} />}
    </div>
  );
}
export default function App() {
  const Router = host ? MemoryRouter : BrowserRouter;
  return (
    <UIProvider>
      <Router>
        <Studio />
      </Router>
    </UIProvider>
  );
}
