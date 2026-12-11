import { useEffect, useState } from "react";
import { studyPhases } from "@/lib/catalog-content";

type Mode = "manual" | "program" | "study" | "hr";
type PhaseId = (typeof studyPhases)[number]["id"];

const MODES: { id: Mode; label: string }[] = [
  { id: "manual", label: "دستی" },
  { id: "program", label: "برنامه زمانی" },
  { id: "study", label: "پروتکل آزمایش" },
  { id: "hr", label: "تطبیقی با ضربان" },
];

function hrPattern(hr: number) {
  const x = Math.min(1, Math.max(0, (hr - 60) / 130));
  const freq = 1 + x * 7;
  const period = 1000 / freq;
  const duty = 0.22 + x * 0.42;
  return { period, duty, freq };
}

function isOpaque(
  mode: Mode,
  clock: number,
  manualOpaque: boolean,
  clearMs: number,
  opaqueMs: number,
  phase: PhaseId,
  hr: number,
) {
  if (mode === "manual") return manualOpaque;
  if (mode === "study") {
    const current = studyPhases.find((item) => item.id === phase) ?? studyPhases[1];
    const seconds = (clock % 6000) / 1000;
    return seconds >= current.from && seconds < current.to;
  }
  if (mode === "program") {
    const cycle = Math.max(80, clearMs + opaqueMs);
    return clock % cycle >= clearMs;
  }
  const { period, duty } = hrPattern(hr);
  return clock % period >= period * (1 - duty);
}

export function Simulator() {
  const [mode, setMode] = useState<Mode>("study");
  const [manualOpaque, setManualOpaque] = useState(false);
  const [clearMs, setClearMs] = useState(450);
  const [opaqueMs, setOpaqueMs] = useState(180);
  const [phase, setPhase] = useState<PhaseId>("mid");
  const [hr, setHr] = useState(128);
  const [playing, setPlaying] = useState(true);
  const [clock, setClock] = useState(0);

  useEffect(() => {
    if (mode === "manual") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      if (mode === "study") {
        const current = studyPhases.find((item) => item.id === phase) ?? studyPhases[1];
        setClock(((current.from + current.to) / 2) * 1000);
      }
      return;
    }
    if (!playing) return;

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      setClock((prev) => (mode === "study" ? (prev + dt) % 6000 : prev + dt));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [mode, playing, phase]);

  const opaque = isOpaque(mode, clock, manualOpaque, clearMs, opaqueMs, phase, hr);
  const seconds = mode === "study" ? (clock % 6000) / 1000 : 0;
  const pattern = hrPattern(hr);
  const ball = mode === "study" ? 8 + (seconds / 6) * 78 : 46;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="flex flex-col gap-4 lg:col-span-5">
        <div className="grid grid-cols-2 gap-2" role="group" aria-label="حالت کنترل">
          {MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={mode === item.id}
              onClick={() => setMode(item.id)}
              className={
                "min-h-11 border px-3 py-2 text-sm font-medium " +
                (mode === item.id
                  ? "border-ink bg-ink text-paper"
                  : "border-line bg-foam text-ink hover:border-ink")
              }
            >
              {item.label}
            </button>
          ))}
        </div>

        {mode === "manual" ? (
          <div className="flex flex-col gap-3 border border-line bg-foam p-4">
            <p className="text-sm text-ink-soft">
              مربی همان لحظه شیشه را مات یا شفاف می‌کند. این حالتِ کنترل از راه دور است.
            </p>
            <button
              type="button"
              onClick={() => setManualOpaque((value) => !value)}
              className="min-h-11 bg-copper-deep px-4 text-paper"
            >
              {manualOpaque ? "شفاف کن" : "مات کن"}
            </button>
          </div>
        ) : null}

        {mode === "program" ? (
          <div className="flex flex-col gap-4 border border-line bg-foam p-4">
            <label className="flex flex-col gap-2 text-sm">
              <span className="flex justify-between text-ink-soft">
                <span>مدت شفاف</span>
                <span className="font-mono text-ink">{clearMs} ms</span>
              </span>
              <input
                type="range"
                min={80}
                max={1200}
                step={10}
                value={clearMs}
                onChange={(event) => setClearMs(Number(event.target.value))}
              />
            </label>
            <label className="flex flex-col gap-2 text-sm">
              <span className="flex justify-between text-ink-soft">
                <span>مدت مات</span>
                <span className="font-mono text-ink">{opaqueMs} ms</span>
              </span>
              <input
                type="range"
                min={40}
                max={800}
                step={10}
                value={opaqueMs}
                onChange={(event) => setOpaqueMs(Number(event.target.value))}
              />
            </label>
            <p className="text-sm text-muted">
              توالی و مدت، همان چیزی است که نرم‌افزار برای برد عینک می‌فرستد.
            </p>
          </div>
        ) : null}

        {mode === "study" ? (
          <div className="flex flex-col gap-2">
            {studyPhases.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={phase === item.id}
                onClick={() => setPhase(item.id)}
                className={
                  "min-h-11 border px-3 py-2 text-right " +
                  (phase === item.id
                    ? "border-copper-deep bg-foam"
                    : "border-line bg-paper hover:border-ink")
                }
              >
                <span className="block text-sm font-semibold">{item.label}</span>
                <span className="block text-xs text-muted">{item.hint}</span>
              </button>
            ))}
          </div>
        ) : null}

        {mode === "hr" ? (
          <div className="flex flex-col gap-3 border border-line bg-foam p-4">
            <label className="flex flex-col gap-2 text-sm">
              <span className="flex justify-between">
                <span className="text-ink-soft">ضربان قلب</span>
                <span className="font-mono text-ink">{hr} bpm</span>
              </span>
              <input
                type="range"
                min={60}
                max={190}
                step={1}
                value={hr}
                onChange={(event) => setHr(Number(event.target.value))}
              />
            </label>
            <p className="text-sm text-ink-soft">
              با بالا رفتن ضربان، تواتر انسداد بیشتر می‌شود. این‌جا فقط اصل عملکرد نشان داده
              می‌شود؛ نگاشت دقیق را نرم‌افزار عینک تعیین می‌کند.
            </p>
            <p className="font-mono text-xs text-muted">
              حدود {pattern.freq.toFixed(1)} بار در ثانیه · سهم مات {Math.round(pattern.duty * 100)}٪
            </p>
          </div>
        ) : null}

        {mode !== "manual" ? (
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            className="no-print min-h-11 border border-ink px-4 text-sm"
          >
            {playing ? "توقف نمایش" : "ادامه نمایش"}
          </button>
        ) : null}
      </div>

      <div className="lg:col-span-7" dir="ltr">
        <div className="relative overflow-hidden border border-night bg-night text-paper">
          <div className="flex items-center justify-between px-4 py-3 font-mono text-xs">
            <span>FIELD OF VIEW</span>
            <span className={opaque ? "text-copper" : "text-paper"}>
              {opaque ? "OCCLUDED" : "CLEAR"}
            </span>
          </div>
          <div className="relative mx-4 mb-4 h-64 border border-paper/30 sm:h-80">
            <div className="absolute inset-y-6 left-3 w-16 border border-paper/40" />
            <div className="absolute top-1/2 left-3 h-px w-10 bg-paper/40" />
            <div
              className="absolute top-1/2 size-4 -translate-y-1/2 rounded-full bg-paper"
              style={{ left: `${ball}%` }}
            />
            <div
              className={
                "absolute inset-0 bg-paper transition-opacity duration-75 " +
                (opaque ? "opacity-100" : "opacity-0")
              }
            />
            <p
              dir="rtl"
              className={
                "absolute inset-x-0 bottom-4 text-center text-sm font-medium " +
                (opaque ? "text-ink" : "text-paper")
              }
            >
              {opaque ? "شیشه مات است — بینایی مسدود" : "شیشه شفاف است — اطلاعات دیداری برقرار"}
            </p>
          </div>
          {mode === "study" ? (
            <div className="px-4 pb-4">
              <div className="relative h-8 border border-paper/30">
                {studyPhases.map((item) => (
                  <div
                    key={item.id}
                    className={"absolute inset-y-0 " + (item.id === phase ? "bg-copper" : "bg-paper/15")}
                    style={{
                      left: `${(item.from / 6) * 100}%`,
                      width: `${((item.to - item.from) / 6) * 100}%`,
                    }}
                  />
                ))}
                <div
                  className="absolute inset-y-0 w-px bg-paper"
                  style={{ left: `${(seconds / 6) * 100}%` }}
                />
              </div>
              <div className="mt-2 flex justify-between font-mono text-xs text-paper/70">
                <span>0s</span>
                <span>{seconds.toFixed(1)}s</span>
                <span>6s</span>
              </div>
            </div>
          ) : (
            <p dir="rtl" className="px-4 pb-4 text-sm text-paper/80">
              دریچه دید، وضعیت الکتریکی شیشه را نشان می‌دهد.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
