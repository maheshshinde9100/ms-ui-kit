import type {
  ReactNode,
  ComponentType,
  ComponentPropsWithoutRef,
  ChangeEventHandler,
} from "react";
type View<P = {}> = ComponentType<
  P & { className?: string; children?: ReactNode }
>;
type Native<T extends "button" | "input"> = ComponentPropsWithoutRef<T>;
type Label = { label?: string };
type Size = { size?: string };
type Variant = { variant?: string };
type Appearance = Size & Variant;
type Extra = Record<string, unknown>;
type Select<T> = { value?: T; onChange?: (value: T) => void };
type Overlay = {
  isOpen: boolean;
  onClose: () => void;
  title?: ReactNode;
  size?: string;
};
export const DepthButton: View<Native<"button">>;
export const Keycap: View<Native<"button">>;
export const DepthSwitch: View<Omit<Native<"input">, "type"> & Label>;
export const DepthSlider: View<Omit<Native<"input">, "type"> & Label>;
export const ProgressRing: ComponentType<Label & { value?: number }>;
export const LayerStack: ComponentType<Label>;
export const Button: View<
  Native<"button"> &
    Appearance & {
      loading?: boolean;
      fullWidth?: boolean;
      startIcon?: ReactNode;
      endIcon?: ReactNode;
    }
>;
export const Input: View<
  Omit<Native<"input">, "size"> &
    Appearance &
    Label & {
      error?: ReactNode;
      helpText?: ReactNode;
      startIcon?: ReactNode;
      endIcon?: ReactNode;
      fullWidth?: boolean;
    }
>;
export const Card: View<
  Variant & {
    elevated?: boolean;
    rounded?: boolean;
    hoverable?: boolean;
    bordered?: boolean;
    width?: string;
  }
>;
export const CardHeader: View<Extra>,
  CardBody: View<Extra>,
  CardFooter: View<Extra>,
  CardMedia: View<Extra>;
export const Alert: View<
  Variant & {
    title?: ReactNode;
    styleType?: string;
    onClose?: () => void;
    icon?: ReactNode;
  }
>;
export const Badge: View<Appearance & { isPill?: boolean; isDot?: boolean }>;
export const Avatar: View<
  Size & {
    name?: string;
    src?: string;
    alt?: string;
    shape?: string;
    status?: string;
    bordered?: boolean;
  }
>;
export const Modal: View<
  Overlay & { footer?: ReactNode; closeOnBackdrop?: boolean }
>;
export const Drawer: View<Overlay & { position?: string }>;
export const Switch: View<
  Appearance &
    Label & {
      checked?: boolean;
      onChange?: (checked: boolean) => void;
      disabled?: boolean;
    }
>;
export const Spinner: View<Appearance>;
export const Accordion: View<{
  items: { title: ReactNode; content: ReactNode }[];
  allowMultiple?: boolean;
}>;
export const Navbar: View<Extra>, Footer: View<Extra>;
export const Skeleton: View<
  Variant & {
    width?: number | string;
    height?: number | string;
    animate?: boolean;
  }
>;
export const Progress: View<
  Appearance & {
    value?: number;
    max?: number;
    showValue?: boolean;
    animated?: boolean;
  }
>;
export const Tabs: View<
  Variant & {
    tabs: {
      id: string;
      label: ReactNode;
      icon?: ReactNode;
      content?: ReactNode;
    }[];
    defaultTab?: string;
    activeColor?: string;
  }
>;
export const Tooltip: View<{
  content: ReactNode;
  position?: string;
  delay?: number;
}>;
export const Breadcrumb: View<{
  items: { label: string; href?: string; icon?: ReactNode }[];
  separator?: ReactNode;
}>;
export const Pagination: View<{
  current?: number;
  total?: number;
  onChange?: (page: number) => void;
}>;
export const Tag: View<
  Appearance & { closable?: boolean; onClose?: () => void }
>;
export const Timeline: View<{ items: Extra[] }>;
export const Rating: View<
  Select<number> & {
    size?: number;
    count?: number;
    readonly?: boolean;
    activeColor?: string;
    inactiveColor?: string;
  }
>;
export const Stepper: View<{
  steps: { label: string; description?: string }[];
  current?: number;
}>;
export const EmptyState: View<{
  icon?: ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}>;
export const Checkbox: View<
  Label & {
    checked?: boolean;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    disabled?: boolean;
    error?: boolean;
    description?: string;
  }
>;
export const Textarea: View<
  Label & {
    placeholder?: string;
    value?: string;
    onChange?: ChangeEventHandler<HTMLTextAreaElement>;
    disabled?: boolean;
    error?: boolean;
    helpText?: string;
    rows?: number;
  }
>;
export const Dropdown: View<
  Select<string> &
    Label & {
      options: { label: string; value: string }[];
      placeholder?: string;
      disabled?: boolean;
    }
>;
export const ThemeToggle: View;
export const DataTable: View<{
  columns: Extra[];
  data: Extra[];
  searchable?: boolean;
  paginated?: boolean;
  pageSize?: number;
}>;
export const ToastProvider: View;
export function useToast(): Record<
  "success" | "error" | "warning" | "info",
  (message: string, options?: Extra) => void
>;
export const CommandPalette: View<
  Overlay & {
    actions: {
      label: string;
      description?: string;
      onSelect: () => void;
      icon?: ReactNode;
    }[];
    placeholder?: string;
  }
>;
export const FileUpload: View<
  Label & {
    onUpload?: (files: File[]) => void;
    accept?: string;
    multiple?: boolean;
    maxSize?: number;
    description?: string;
  }
>;
export const DatePicker: View<
  Label & {
    selected?: Date;
    onChange: (date: Date) => void;
    placeholder?: string;
  }
>;
export const TypewriterEffect: View<{
  texts: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  delay?: number;
  loop?: boolean;
  cursorClassName?: string;
}>;
export const OTPInput: View<
  Select<string> &
    Appearance & {
      length?: number;
      onComplete?: (value: string) => void;
      disabled?: boolean;
      error?: string;
      helpText?: string;
      otpType?: string;
      autoFocus?: boolean;
      placeholder?: string;
    }
>;
export const PluginProvider: View<{ plugins?: Extra[] }>,
  UIProvider: View<{ plugins?: Extra[] }>;
export function usePlugins(): Extra;
export function useComponent(...args: unknown[]): ComponentType;
export function usePluginHook(...args: unknown[]): unknown;
export function usePluginUtil(...args: unknown[]): unknown;
export function usePluginTheme(...args: unknown[]): unknown;
export const CustomCursor: View<{ style?: string; enabled?: boolean }>;
export const CursorSelector: View<{
  currentStyle?: string;
  onStyleChange?: (style: string) => void;
}>;
type NumericControl = {
  defaultValue?: number;
  onChange?: (value: number) => void;
};
export const RotaryKnob: ComponentType<NumericControl & Label>;
export const Compass: ComponentType<NumericControl>;
export const TapeMeasure: ComponentType<NumericControl>;
export const FlipClock: ComponentType,
  AnalogClock: ComponentType,
  Stopwatch: ComponentType;
export const RockerSwitch: ComponentType<
  Label & { defaultOn?: boolean; onChange?: (value: boolean) => void }
>;
export const AudioMixer: ComponentType<{
  onChange?: (channels: number[]) => void;
}>;
export const DialLock: ComponentType<{ onChange?: (digits: number[]) => void }>;
export const StepCounter: ComponentType<
  NumericControl & { min?: number; max?: number }
>;
export const SegmentControl: ComponentType<{
  options?: string[];
  onChange?: (option: string) => void;
}>;
export const AnalogMeter: ComponentType<Label & { value?: number }>;
export const BatteryGauge: ComponentType<{ value?: number }>;
export const LevelMeter: ComponentType<{ value?: number }>;
export const Transport: ComponentType<{
  onChange?: (value: "previous" | "play" | "pause" | "next") => void;
}>;
export const PinPad: ComponentType<{ onComplete?: (pin: string) => void }>;
export const SpringPad: ComponentType<Label & { onPress?: () => void }>;
export const StatusLamp: ComponentType<{
  status?: "error" | "waiting" | "ready";
}>;
export const FanControl: ComponentType<{ onChange?: (speed: number) => void }>;
