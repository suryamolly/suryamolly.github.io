/**
 * Building blocks for project case studies, available in every MDX file
 * (registered in src/mdx-components.tsx). All are server components:
 * plain HTML and CSS, theme-aware, no client JavaScript.
 */
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, Check, X } from "lucide-react";

type Tone = "sky" | "indigo" | "emerald" | "amber" | "rose" | "zinc";

// Full class strings so Tailwind can see them.
const tones: Record<Tone, { band: string; chip: string; label: string }> = {
  sky: {
    band: "border-sky-500/25 bg-sky-500/[0.04]",
    chip: "border-sky-500/25 bg-white/80 dark:bg-sky-500/10",
    label: "text-sky-700 dark:text-sky-300",
  },
  indigo: {
    band: "border-indigo-500/25 bg-indigo-500/[0.04]",
    chip: "border-indigo-500/25 bg-white/80 dark:bg-indigo-500/10",
    label: "text-indigo-700 dark:text-indigo-300",
  },
  emerald: {
    band: "border-emerald-500/25 bg-emerald-500/[0.04]",
    chip: "border-emerald-500/25 bg-white/80 dark:bg-emerald-500/10",
    label: "text-emerald-700 dark:text-emerald-300",
  },
  amber: {
    band: "border-amber-500/30 bg-amber-500/[0.05]",
    chip: "border-amber-500/30 bg-white/80 dark:bg-amber-500/10",
    label: "text-amber-700 dark:text-amber-300",
  },
  rose: {
    band: "border-rose-500/25 bg-rose-500/[0.04]",
    chip: "border-rose-500/25 bg-white/80 dark:bg-rose-500/10",
    label: "text-rose-700 dark:text-rose-300",
  },
  zinc: {
    band: "border-zinc-300 dark:border-zinc-700 border-dashed bg-zinc-50/60 dark:bg-zinc-900/40",
    chip: "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900",
    label: "text-zinc-600 dark:text-zinc-400",
  },
};

function FigureFrame({ kicker, title, caption, children }: { kicker: string; title?: string; caption?: string; children: ReactNode }) {
  return (
    <figure className="not-prose my-10 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400">{kicker}</span>
        {title && <span className="text-sm font-semibold text-zinc-950 dark:text-white">{title}</span>}
      </div>
      {children}
      {caption && <figcaption className="mt-5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{caption}</figcaption>}
    </figure>
  );
}

export type DiagramItem = { label: string; detail?: string };
export type DiagramLayer = { name: string; note?: string; tone?: Tone; items: DiagramItem[] };

/** Layered architecture: bands stacked top to bottom, each depending on the one below. */
export function ArchitectureDiagram({
  title,
  caption,
  layers,
  connector = "depends on",
}: {
  title?: string;
  caption?: string;
  layers: DiagramLayer[];
  /** Label on the arrows between layers; empty string for none. */
  connector?: string;
}) {
  return (
    <FigureFrame kicker="Architecture" title={title} caption={caption}>
      <div>
        {layers.map((layer, index) => {
          const tone = tones[layer.tone ?? "sky"];
          return (
            <div key={layer.name}>
              {index > 0 && (
                <div className="flex items-center justify-center gap-1.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500" aria-hidden>
                  <ArrowDown className="w-3 h-3" />
                  {connector}
                </div>
              )}
              <div className={`rounded-xl border p-3 sm:p-4 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-5 ${tone.band}`}>
                <div className="mb-3 md:mb-0">
                  <div className={`text-sm font-semibold ${tone.label}`}>{layer.name}</div>
                  {layer.note && <div className="mt-0.5 text-xs leading-snug text-zinc-500 dark:text-zinc-400">{layer.note}</div>}
                </div>
                <ul className="flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <li key={item.label} className={`rounded-lg border px-2.5 py-1.5 ${tone.chip}`}>
                      <div className="font-mono text-[12px] font-medium text-zinc-900 dark:text-zinc-100">{item.label}</div>
                      {item.detail && <div className="text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">{item.detail}</div>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </FigureFrame>
  );
}

export type FlowStep = { label: string; detail?: string; tone?: Tone };

/** A pipeline of steps, left to right on wide screens and top to bottom on phones. */
export function Flow({ title, caption, steps }: { title?: string; caption?: string; steps: FlowStep[] }) {
  return (
    <FigureFrame kicker="Flow" title={title} caption={caption}>
      <ol className="flex flex-col md:flex-row md:items-stretch gap-1.5 md:gap-1">
        {steps.map((step, index) => {
          const tone = tones[step.tone ?? "sky"];
          return (
            <li key={step.label} className="contents">
              {index > 0 && (
                <span className="flex items-center justify-center text-zinc-400 dark:text-zinc-500 shrink-0" aria-hidden>
                  <ArrowDown className="w-4 h-4 md:hidden" />
                  <ArrowRight className="w-4 h-4 hidden md:block" />
                </span>
              )}
              <div className={`flex-1 min-w-0 rounded-xl border p-3 ${tone.band}`}>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">{String(index + 1).padStart(2, "0")}</span>
                  <span className={`text-sm font-semibold ${tone.label}`}>{step.label}</span>
                </div>
                {step.detail && <p className="mt-1 text-xs leading-snug text-zinc-600 dark:text-zinc-400">{step.detail}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </FigureFrame>
  );
}

/** One architecture decision: what was chosen, what was turned down, and why. */
export function Decision({ title, rejected, children }: { title: string; rejected?: string; children: ReactNode }) {
  return (
    <section className="not-prose my-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <Check className="w-3.5 h-3.5" />
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-semibold leading-snug text-zinc-950 dark:text-white">{title}</h3>
          {rejected && (
            <p className="mt-2 flex items-start gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              <X className="mt-0.5 w-3 h-3 shrink-0 text-rose-500" />
              <span>
                <span className="font-medium text-zinc-600 dark:text-zinc-300">Instead of:</span> {rejected}
              </span>
            </p>
          )}
          <div className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 [&_code]:font-mono [&_code]:text-[0.85em] [&_strong]:text-zinc-900 dark:[&_strong]:text-white">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/** A row of headline numbers. */
export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="not-prose my-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 p-4">
          <dt className="sr-only">{item.label}</dt>
          <dd>
            <div className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">{item.value}</div>
            <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{item.label}</div>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Portrait phone screenshots: a swipeable row on phones, a grid on wide screens. */
export function PhoneGallery({
  images,
  caption,
}: {
  images: { src: string; alt: string; label?: string }[];
  caption?: string;
}) {
  return (
    <figure className="not-prose my-10">
      <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
        {images.map((image) => (
          <li key={image.src} className="w-40 shrink-0 snap-start sm:w-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.src}
              alt={image.alt}
              width={540}
              height={960}
              loading="lazy"
              className="w-full h-auto rounded-2xl ring-1 ring-zinc-200 dark:ring-zinc-800 shadow-sm"
            />
            {image.label && <div className="mt-2 text-center text-xs text-zinc-500 dark:text-zinc-400">{image.label}</div>}
          </li>
        ))}
      </ul>
      {caption && <figcaption className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">{caption}</figcaption>}
    </figure>
  );
}

/** One presentation slide with an optional caption. */
export function Slide({
  src,
  alt,
  caption,
  width = 1600,
  height = 837,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}) {
  return (
    <figure className="not-prose my-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className="w-full h-auto rounded-xl ring-1 ring-zinc-200 dark:ring-zinc-800 shadow-sm"
      />
      {caption && <figcaption className="mt-2.5 text-xs text-zinc-500 dark:text-zinc-400">{caption}</figcaption>}
    </figure>
  );
}

/** Event photos of mixed orientation, laid out as a two-column masonry grid. */
export function PhotoGrid({
  images,
  caption,
}: {
  images: { src: string; alt: string; width: number; height: number }[];
  caption?: string;
}) {
  return (
    <figure className="not-prose my-10">
      <ul className="columns-1 sm:columns-2 gap-3 [&>li]:mb-3">
        {images.map((image) => (
          <li key={image.src} className="break-inside-avoid">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              className="w-full h-auto rounded-xl ring-1 ring-zinc-200 dark:ring-zinc-800"
            />
          </li>
        ))}
      </ul>
      {caption && <figcaption className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{caption}</figcaption>}
    </figure>
  );
}
