import * as React from "react";
import * as UI from "./components";

// Inputs
export function RotaryKnobExample() {
  return <UI.RotaryKnob />;
}

// Display
export function FlipClockExample() {
  return <UI.FlipClock />;
}

// Inputs
export function RockerSwitchExample() {
  return <UI.RockerSwitch />;
}

// Inputs
export function AudioMixerExample() {
  return <UI.AudioMixer />;
}

// Inputs
export function StepCounterExample() {
  return <UI.StepCounter />;
}

// Inputs
export function SegmentControlExample() {
  return <UI.SegmentControl />;
}

// Feedback
export function AnalogMeterExample() {
  const [level, setLevel] = React.useState(68);
  return (
    <button
      type="button"
      aria-label="Change level"
      onClick={() => setLevel((level + 20) % 101)}
    >
      <UI.AnalogMeter value={level} />
    </button>
  );
}

// Actions
export function TransportExample() {
  const [track, setTrack] = React.useState(1);
  return (
    <div style={{ display: "grid", gap: 16, textAlign: "center" }}>
      <UI.Transport
        onChange={(action) => {
          if (action === "previous") setTrack((n) => (n === 1 ? 8 : n - 1));
          if (action === "next") setTrack((n) => (n % 8) + 1);
        }}
      />
      <output>Track 0{track}</output>
    </div>
  );
}

// Inputs
export function PinPadExample() {
  return <UI.PinPad />;
}

// Display
export function CompassExample() {
  return <UI.Compass />;
}

// Feedback
export function BatteryGaugeExample() {
  const [level, setLevel] = React.useState(68);
  return (
    <button
      type="button"
      aria-label="Change level"
      onClick={() => setLevel((level + 20) % 101)}
    >
      <UI.BatteryGauge value={level} />
    </button>
  );
}

// Actions
export function StopwatchExample() {
  return <UI.Stopwatch />;
}

// Actions
export function SpringPadExample() {
  return <UI.SpringPad />;
}

// Inputs
export function TapeMeasureExample() {
  return <UI.TapeMeasure />;
}

// Feedback
export function StatusLampExample() {
  const [index, setIndex] = React.useState(2);
  return (
    <button
      type="button"
      aria-label="Cycle status"
      onClick={() => setIndex((index + 1) % 3)}
    >
      <UI.StatusLamp
        status={index === 0 ? "error" : index === 1 ? "waiting" : "ready"}
      />
    </button>
  );
}

// Actions
export function FanControlExample() {
  return <UI.FanControl />;
}

// Feedback
export function LevelMeterExample() {
  const [level, setLevel] = React.useState(68);
  return (
    <button
      type="button"
      aria-label="Change level"
      onClick={() => setLevel((level + 20) % 101)}
    >
      <UI.LevelMeter value={level} />
    </button>
  );
}

// Inputs
export function DialLockExample() {
  return <UI.DialLock />;
}

// Display
export function AnalogClockExample() {
  return <UI.AnalogClock />;
}

// Actions
export function DepthButtonExample() {
  const [done, setDone] = React.useState(false);
  return (
    <UI.DepthButton onClick={() => setDone(!done)}>
      {done ? "Saved" : "Save changes"}
    </UI.DepthButton>
  );
}

// Inputs
export function DepthSwitchExample() {
  return <UI.DepthSwitch defaultChecked label="Notifications" />;
}

// Feedback
export function ProgressRingExample() {
  const [level, setLevel] = React.useState(72);
  return (
    <button
      type="button"
      aria-label="Change level"
      onClick={() => setLevel((level + 20) % 101)}
    >
      <UI.ProgressRing value={level} />
    </button>
  );
}

// Actions
export function KeycapExample() {
  const [key, setKey] = React.useState("⌘");
  return (
    <UI.Keycap onClick={() => setKey(key === "⌘" ? "K" : "⌘")}>{key}</UI.Keycap>
  );
}

// Inputs
export function DepthSliderExample() {
  return <UI.DepthSlider defaultValue={65} />;
}

// Inputs
export function RatingExample() {
  const [stars, setStars] = React.useState(4);
  return <UI.Rating value={stars} size={32} onChange={setStars} />;
}

// Display
export function LayerStackExample() {
  return <UI.LayerStack />;
}

// Actions
export function ButtonExample() {
  return <UI.Button>Continue →</UI.Button>;
}

// Display
export function BadgeExample() {
  return (
    <UI.Badge variant="success" size="lg">
      Online
    </UI.Badge>
  );
}

// Inputs
export function InputExample() {
  return <UI.Input placeholder="Email address" type="email" />;
}

// Display
export function AccordionExample() {
  return (
    <UI.Accordion
      items={[
        { title: "What’s included?", content: "React components and styles." },
      ]}
    />
  );
}

// Inputs
export function SwitchExample() {
  const [on, setOn] = React.useState(true);
  return <UI.Switch checked={on} onChange={setOn} label="Auto sync" />;
}

// Display
export function AvatarExample() {
  return <UI.Avatar name="Alex Chen" size="xl" status="online" />;
}

// Feedback
export function ProgressExample() {
  return <UI.Progress showValue value={64} size="lg" />;
}

// Feedback
export function SpinnerExample() {
  return <UI.Spinner size="xl" />;
}

// Navigation
export function TabsExample() {
  return (
    <UI.Tabs
      tabs={[
        { id: "a", label: "Design" },
        { id: "b", label: "Code" },
      ]}
    />
  );
}

// Feedback
export function AlertExample() {
  return <UI.Alert variant="success">Changes saved</UI.Alert>;
}

// Inputs
export function CheckboxExample() {
  const [on, setOn] = React.useState(true);
  return (
    <UI.Checkbox
      label="Stay signed in"
      checked={on}
      onChange={() => setOn(!on)}
    />
  );
}

// Display
export function CardExample() {
  return (
    <UI.Card hoverable>
      <UI.CardBody>
        <strong>Studio plan</strong>
        <p>$12 per month</p>
      </UI.CardBody>
    </UI.Card>
  );
}

// Display
export function TagExample() {
  return <UI.Tag size="lg">TypeScript</UI.Tag>;
}

// Inputs
export function OTPInputExample() {
  return <UI.OTPInput length={4} placeholder="·" />;
}

// Inputs
export function DropdownExample() {
  const [color, setColor] = React.useState("blue");
  return (
    <UI.Dropdown
      value={color}
      onChange={setColor}
      options={[
        { value: "blue", label: "Ocean blue" },
        { value: "red", label: "Ruby red" },
      ]}
    />
  );
}

// Inputs
export function DatePickerExample() {
  const [date, setDate] = React.useState(new Date());
  return <UI.DatePicker selected={date} onChange={setDate} />;
}

// Inputs
export function TextareaExample() {
  return <UI.Textarea rows={2} placeholder="Add a comment…" />;
}

// Inputs
export function FileUploadExample() {
  return <UI.FileUpload onUpload={(files) => console.log(files)} />;
}

// Navigation
export function BreadcrumbExample() {
  return (
    <UI.Breadcrumb items={[{ label: "Workspace" }, { label: "Projects" }]} />
  );
}

// Navigation
export function PaginationExample() {
  const [page, setPage] = React.useState(1);
  return <UI.Pagination current={page} total={3} onChange={setPage} />;
}

// Navigation
export function StepperExample() {
  return (
    <UI.Stepper
      current={1}
      steps={[{ label: "Start" }, { label: "Build" }, { label: "Ship" }]}
    />
  );
}

// Feedback
export function SkeletonExample() {
  return <UI.Skeleton width="180px" height="32px" />;
}

// Display
export function TimelineExample() {
  return (
    <UI.Timeline
      items={[{ title: "Design", active: true }, { title: "Develop" }]}
    />
  );
}

// Display
export function DataTableExample() {
  return (
    <UI.DataTable
      searchable={false}
      paginated={false}
      columns={[
        { key: "project", label: "Project" },
        { key: "status", label: "State" },
      ]}
      data={[{ project: "Orbit", status: "Live" }]}
    />
  );
}

// Feedback
export function EmptyStateExample() {
  return <UI.EmptyState title="No projects yet" />;
}

// Display
export function TypewriterEffectExample() {
  return <UI.TypewriterEffect texts={["Hello, world.", "Hello, React."]} />;
}

// Feedback
export function TooltipExample() {
  return (
    <UI.Tooltip content="Keyboard shortcut">
      <UI.Button>Hover me</UI.Button>
    </UI.Tooltip>
  );
}

// Actions
export function ThemeToggleExample() {
  return <UI.ThemeToggle />;
}

// Feedback
export function ToastExample() {
  const toast = UI.useToast();
  return (
    <UI.Button onClick={() => toast.success("Project saved")}>
      Show toast
    </UI.Button>
  );
}

// Navigation
export function NavbarExample() {
  return <UI.Navbar logo="Studio" />;
}

// Navigation
export function FooterExample() {
  return <UI.Footer logoText="Studio" description="Built with React." />;
}

// Overlays
export function ModalExample() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <UI.Button onClick={() => setOpen(true)}>Open modal</UI.Button>
      <UI.Modal isOpen={open} onClose={() => setOpen(false)} title="Workspace">
        Project settings
      </UI.Modal>
    </>
  );
}

// Overlays
export function DrawerExample() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <UI.Button onClick={() => setOpen(true)}>Open drawer</UI.Button>
      <UI.Drawer isOpen={open} onClose={() => setOpen(false)} title="Workspace">
        Project settings
      </UI.Drawer>
    </>
  );
}

// Overlays
export function CommandPaletteExample() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <UI.Button onClick={() => setOpen(true)}>Open commands</UI.Button>
      <UI.CommandPalette
        isOpen={open}
        onClose={() => setOpen(false)}
        actions={[{ label: "Close palette", onSelect: () => setOpen(false) }]}
      />
    </>
  );
}
