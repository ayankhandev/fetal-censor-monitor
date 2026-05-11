"use client";

import { useEffect, useRef, useState, useCallback, memo } from "react";

interface DecodedSample {
  seq: number;
  values: [number, number, number, number];
}

const CHANNEL_CONFIG = [
  {
    id: 1,
    label: "FHR Primary",
    color: "#fbbf24",
    glowClass: "glow-amber",
    textGlow: "text-glow-amber",
  },
  {
    id: 2,
    label: "FHR Secondary",
    color: "#2dd4bf",
    glowClass: "glow-teal",
    textGlow: "text-glow-teal",
  },
  {
    id: 3,
    label: "TOCO",
    color: "#fb7185",
    glowClass: "glow-rose",
    textGlow: "",
  },
  {
    id: 4,
    label: "Maternal ECG",
    color: "#38bdf8",
    glowClass: "glow-sky",
    textGlow: "",
  },
];

/* ─── Waveform Canvas with Glow ─── */
const WaveformCanvas = memo(function WaveformCanvas({
  data,
  color,
}: {
  data: number[];
  color: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || data.length < 2) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    const pad = 8;

    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;

    ctx.clearRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = "rgba(255,255,255,0.03)";
    ctx.lineWidth = 1;
    for (let i = 1; i < 5; i++) {
      const y = (h / 5) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    for (let i = 1; i < 8; i++) {
      const x = (w / 8) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    // Build path points
    const step = w / (data.length - 1);
    const points = data.map((v, i) => ({
      x: i * step,
      y: h - pad - ((v - min) / range) * (h - pad * 2),
    }));

    // Glow layer (blurred shadow)
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
    ctx.restore();

    // Core line
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();

    // Fill gradient under curve
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, color + "18");
    gradient.addColorStop(1, color + "00");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(points[0].x, h);
    points.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.lineTo(points[points.length - 1].x, h);
    ctx.closePath();
    ctx.fill();
  }, [data, color]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-28 sm:h-36"
      style={{ display: "block" }}
    />
  );
});

/* ─── Channel Module ─── */
const ChannelModule = memo(function ChannelModule({
  config,
  value,
  history,
  index,
}: {
  config: (typeof CHANNEL_CONFIG)[number];
  value: number;
  history: number[];
  index: number;
}) {
  return (
    <div
      className={`boot-item hardware-bezel rounded-2xl p-5 sm:p-6 relative overflow-hidden ${config.glowClass}`}
      style={{ animationDelay: `${0.3 + index * 0.15}s` }}
    >
      {/* Accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-60"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${config.color} 50%, transparent 100%)`,
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{
              backgroundColor: config.color,
              boxShadow: `0 0 8px ${config.color}`,
            }}
          />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ivory-dim">
            {config.label}
          </span>
        </div>
        <span className="text-[10px] text-ivory-dim/60 font-mono">ADC-24</span>
      </div>

      {/* Value */}
      <div className="mb-4">
        <p
          className={`text-4xl sm:text-5xl font-mono font-medium tracking-tight ${config.textGlow}`}
          style={{ color: config.color }}
        >
          {value.toLocaleString()}
        </p>
        <p className="text-[10px] text-ivory-dim/50 mt-1 font-mono uppercase tracking-wider">
          Raw Voltage Reading
        </p>
      </div>

      {/* Waveform */}
      <div className="relative rounded-lg overflow-hidden bg-black/20 border border-white/4">
        <WaveformCanvas data={history} color={config.color} />
      </div>
    </div>
  );
});

/* ─── Video Player ─── */
const VideoPlayer = memo(function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [needsInteraction, setNeedsInteraction] = useState(false);

  const tryPlay = useCallback(async () => {
    const v = videoRef.current;
    if (!v || !v.paused) return;
    try {
      v.muted = false;
      await v.play();
      setNeedsInteraction(false);
    } catch {
      setNeedsInteraction(true);
    }
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onCanPlay = () => tryPlay();
    v.addEventListener("canplay", onCanPlay);
    const t = setTimeout(() => tryPlay(), 300);
    return () => {
      v.removeEventListener("canplay", onCanPlay);
      clearTimeout(t);
    };
  }, [tryPlay]);

  const handleInteraction = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    v.play().catch(() => {});
    setNeedsInteraction(false);
  }, []);

  return (
    <div
      className="boot-item hardware-bezel rounded-2xl overflow-hidden relative crt-scanlines"
      style={{ animationDelay: "0.1s" }}
    >
      {/* Bezel top bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/6 bg-white/2">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-glow/70" />
            <span className="w-2 h-2 rounded-full bg-amber-glow/70" />
            <span className="w-2 h-2 rounded-full bg-teal-glow/70" />
          </div>
          <span className="text-[10px] text-ivory-dim/50 font-mono ml-2 uppercase tracking-wider">
            Fetal Lite Unit — Promotional
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-glow animate-pulse" />
          <span className="text-[10px] text-teal-glow font-mono uppercase tracking-wider">
            Live
          </span>
        </div>
      </div>

      {/* Video area */}
      <div
        className="relative aspect-video bg-black cursor-pointer"
        onClick={needsInteraction ? handleInteraction : undefined}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover opacity-90"
          src="/video.mp4"
          autoPlay
          loop
          playsInline
          preload="auto"
          onError={(e) => {
            (e.currentTarget as HTMLVideoElement).style.display = "none";
          }}
        />

        {needsInteraction && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="w-16 h-16 rounded-full bg-white/8 flex items-center justify-center mb-4 ring-1 ring-white/20">
              <svg
                className="w-7 h-7 text-ivory"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="text-ivory font-semibold text-lg tracking-wide">
              Click to Play
            </p>
            <p className="text-ivory-dim/60 text-xs mt-1 font-mono">
              Unmuted autoplay requires interaction
            </p>
          </div>
        )}
      </div>
    </div>
  );
});

/* ─── Main Monitor ─── */
export default function FetalMonitor() {
  const [channelValues, setChannelValues] = useState<
    [number, number, number, number]
  >([0, 0, 0, 0]);
  const [seq, setSeq] = useState(0);
  const [status, setStatus] = useState<"idle" | "streaming" | "done">("idle");

  const workersRef = useRef<Worker[]>([]);
  const decodedRef = useRef<DecodedSample[]>([]);
  const seqRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const statusRef = useRef(status);
  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  const historyRef = useRef<number[][]>([[], [], [], []]);
  const [histories, setHistories] = useState<number[][]>([[], [], [], []]);

  /* ─── Workers ─── */
  useEffect(() => {
    const workers: Worker[] = [];
    for (let i = 0; i < 4; i++)
      workers.push(new Worker("/workers/channel-worker.js"));
    workersRef.current = workers;
    return () => {
      workers.forEach((w) => w.terminate());
      if (timerRef.current) clearInterval(timerRef.current);
      abortRef.current?.abort();
    };
  }, []);

  /* ─── Start Stream ─── */
  const startStream = useCallback(async () => {
    if (statusRef.current === "streaming") return;
    setStatus("streaming");
    decodedRef.current = [];
    seqRef.current = 0;
    historyRef.current = [[], [], [], []];
    setHistories([[], [], [], []]);

    abortRef.current = new AbortController();

    timerRef.current = setInterval(() => {
      const queue = decodedRef.current;
      if (queue.length === 0) return;

      const target = Math.floor(seqRef.current / 100) * 100;
      let best: DecodedSample | null = null;
      for (let i = queue.length - 1; i >= 0; i--) {
        if (queue[i].seq <= target && queue[i].seq % 100 === 0) {
          best = queue[i];
          break;
        }
      }

      if (best) {
        setChannelValues(best.values);
        setSeq(best.seq);
        const h = historyRef.current;
        for (let c = 0; c < 4; c++) {
          h[c] = [...h[c], best.values[c]].slice(-80);
        }
        historyRef.current = h;
        setHistories(h.map((arr) => [...arr]));
      }

      if (queue.length > 2000) {
        decodedRef.current = queue.slice(-1000);
      }
    }, 100);

    try {
      const res = await fetch("/api/stream", {
        signal: abortRef.current.signal,
      });
      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line.trim()) continue;
          const batch = JSON.parse(line) as Array<{
            timestamp: string;
            sampleNum: number;
            ch1: string;
            ch2: string;
            ch3: string;
            ch4: string;
          }>;

          const hexArrays = [
            batch.map((s) => s.ch1),
            batch.map((s) => s.ch2),
            batch.map((s) => s.ch3),
            batch.map((s) => s.ch4),
          ];

          const promises = workersRef.current.map(
            (worker, idx) =>
              new Promise<number[]>((resolve) => {
                const handler = (e: MessageEvent) => {
                  worker.removeEventListener("message", handler);
                  resolve(e.data.results);
                };
                worker.addEventListener("message", handler);
                worker.postMessage({ hexValues: hexArrays[idx] });
              }),
          );

          const [r1, r2, r3, r4] = await Promise.all(promises);

          const decoded: DecodedSample[] = [];
          for (let i = 0; i < batch.length; i++) {
            seqRef.current += 1;
            decoded.push({
              seq: seqRef.current,
              values: [r1[i], r2[i], r3[i], r4[i]],
            });
          }
          decodedRef.current.push(...decoded);
        }
      }

      setStatus("done");
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        console.error(err);
        setStatus("idle");
      }
    } finally {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  }, []);

  /* ─── Stop Stream ─── */
  const stopStream = useCallback(() => {
    abortRef.current?.abort();
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setStatus("idle");
  }, []);

  const statusLabel =
    status === "streaming"
      ? "Acquiring"
      : status === "done"
        ? "Complete"
        : "Standby";
  const statusColor =
    status === "streaming"
      ? "bg-teal-glow"
      : status === "done"
        ? "bg-sky-glow"
        : "bg-ivory-dim";

  return (
    <div className="min-h-screen bg-obsidian text-ivory relative">
      {/* Header */}
      <header className="border-b border-white/6 relative">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-6 sm:py-8 flex items-end justify-between">
          <div className="boot-item" style={{ animationDelay: "0.05s" }}>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-ivory-dim/60 mb-2">
              Real-Time Acquisition System
            </p>
            <h1
              className="text-4xl sm:text-5xl tracking-tight text-ivory"
              style={{
                fontFamily: 'var(--font-display), "Bodoni Moda", serif',
              }}
            >
              Fetal Lite
            </h1>
            <p className="text-xs text-ivory-dim/50 mt-1 font-mono tracking-wider">
              Sensor Monitor v2.1
            </p>
          </div>

          <div
            className="boot-item flex items-center gap-6"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="text-right hidden sm:block">
              <p className="text-[10px] text-ivory-dim/40 font-bold uppercase tracking-[0.2em] mb-1">
                Sample
              </p>
              <p className="text-xl font-mono text-ivory tracking-tight">
                {seq.toLocaleString()}
              </p>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/8 bg-white/2">
              <span
                className={`w-2 h-2 rounded-full ${statusColor} ${status === "streaming" ? "animate-pulse" : ""}`}
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-ivory-dim">
                {statusLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Decorative line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-amber-glow/20 to-transparent" />
      </header>

      <main className="max-w-6xl mx-auto px-6 sm:px-10 py-8 sm:py-12 flex flex-col gap-10">
        {/* Video */}
        <section className="max-w-3xl mx-auto w-full">
          <VideoPlayer />
        </section>

        {/* Controls */}
        <section
          className="boot-item flex items-center justify-center gap-4"
          style={{ animationDelay: "0.5s" }}
        >
          <button
            onClick={startStream}
            disabled={status === "streaming"}
            className="group relative px-8 py-3 bg-transparent border border-amber-glow/30 text-amber-glow rounded-xl font-mono text-sm font-medium tracking-wider uppercase transition-all duration-300 hover:bg-amber-glow/5 hover:border-amber-glow/50 hover:shadow-[0_0_20px_rgba(251,191,36,0.1)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <span className="relative z-10">
              {status === "streaming" ? "Acquiring…" : "Start Acquisition"}
            </span>
          </button>
          <button
            onClick={stopStream}
            disabled={status !== "streaming"}
            className="px-8 py-3 border border-white/10 text-ivory-dim rounded-xl font-mono text-sm font-medium tracking-wider uppercase transition-all duration-300 hover:border-white/20 hover:text-ivory disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            Stop
          </button>
        </section>

        {/* Info strip */}
        <section
          className="boot-item max-w-2xl mx-auto text-center"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-white/6 bg-white/2">
            <svg
              className="w-4 h-4 text-amber-glow/70 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zM8.25 9.75h.008v.008H8.25V9.75zm0 3h.008v.008H8.25V12.75z"
              />
            </svg>
            <p className="text-xs text-ivory-dim/70 leading-relaxed">
              Channel values are 24-bit ADC voltage readings. Like ECG or EMG,
              physiological signals oscillate in waveforms —
              <span className="text-ivory-dim">
                {" "}
                rising and falling naturally
              </span>
              . Only the sample counter increases monotonically.
            </p>
          </div>
        </section>

        {/* Channels */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CHANNEL_CONFIG.map((config, i) => (
            <ChannelModule
              key={config.id}
              config={config}
              value={channelValues[i]}
              history={histories[i]}
              index={i}
            />
          ))}
        </section>

        {/* Footer */}
        <footer
          className="boot-item text-center pt-8 pb-12"
          style={{ animationDelay: "0.9s" }}
        >
          <div className="inline-flex items-center gap-4">
            <div className="h-px w-12 bg-white/8" />
            <p className="text-[10px] text-ivory-dim/30 font-mono uppercase tracking-[0.3em]">
              Fetal Lite Sensor Unit — 1000 Hz • 4-Channel ADC
            </p>
            <div className="h-px w-12 bg-white/8" />
          </div>
        </footer>
      </main>
    </div>
  );
}
