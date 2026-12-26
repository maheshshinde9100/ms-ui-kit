# MS UI Kit

React components with layered surfaces, interactive previews and copyable examples. The [VS Code extension](https://marketplace.visualstudio.com/items?itemName=maheshshinde9100.ms-ui-kit) uses the same gallery as the website.

## Install

Use React 18 or later. Import the CSS once in your app. It includes the utility classes the components use.

```sh
npm install https://raw.githubusercontent.com/maheshshinde9100/ms-ui-kit/main/public/releases/ms-ui-kit-0.5.0.tgz
```

```jsx
import { DepthButton, DepthSwitch, ProgressRing } from "ms-ui-kit";
import "ms-ui-kit/styles.css";

export default function Settings() {
  return (
    <section>
      <DepthSwitch label="Notifications" defaultChecked />
      <ProgressRing value={72} label="Setup progress" />
      <DepthButton onClick={() => console.log("Saved")}>Save changes</DepthButton>
    </section>
  );
}
```

## Components in 0.5.0

The gallery now has 60 examples. The new instruments include RotaryKnob, FlipClock, RockerSwitch, AudioMixer, StepCounter, SegmentControl, AnalogMeter, Transport, PinPad, Compass, BatteryGauge, Stopwatch, SpringPad, TapeMeasure, StatusLamp, FanControl, LevelMeter, DialLock and AnalogClock. Use defaultValue and onChange for the knob, compass and tape measure. The display meters take a value from 0 to 100. The website loads Three.js separately for the draggable sculptures. The component package has no WebGL dependency.

| Component | Usage |
| --- | --- |
| DepthButton | Native button attributes, defaults to type button |
| DepthSwitch | Native checkbox events, checked or defaultChecked, accessible label |
| DepthSlider | Native range input attributes including min, max, step and defaultValue |
| Keycap | Raised keyboard-style button with native button attributes |
| ProgressRing | Percentage value from 0 to 100 and an accessible label |
| LayerStack | Decorative CSS 3D illustration with a label and hover motion |

The original exports remain available, including Button, Card, Input, Dialog-style Modal, Drawer, DatePicker, DataTable, Tabs and ToastProvider. Use UIProvider around your app for ThemeToggle, Navbar and useToast. Navbar and Footer support React Router and fall back to native links. Apply the dark class to the root element to use dark tokens without the provider.

The stylesheet defines root variables and Tailwind utilities. Check for class name collisions when combining it with existing global styles.

## Development

Use Node 22.12+ and npm. Run `npm ci` and `npm run dev`. The source examples in `src/examples.jsx` supply both the website and the packaged VS Code gallery. Keep each example as an exported function with its category comment.

- `npm run build` builds the site in dist.
- `npm pack` builds the package in lib and writes a tarball.
- `npm run build:extension` generates the offline gallery and snippet catalog.
- `npm test` builds the library and gallery and checks TSX and insertion.
- Start `npm run preview` after building the site, then run `node scripts/check.mjs` and `node scripts/webview.mjs` with Chrome installed.
- Run `vsce package --no-dependencies` inside vscode_extension to create an installable VSIX.

MIT © Mahesh Shinde
