"use client";

import { useId, useState } from "react";
import { Check } from "lucide-react";
import { ContactButtons } from "./ContactButtons";
import { emailUrl } from "@/data/site";

/**
 * Visual specification builder for the Custom Carpets page.
 * The preview is an illustration of the choices, not a rendering of a finished carpet.
 * Options are starting points for a conversation; availability is confirmed by the team.
 */

const shapes = ["Rectangle", "Square", "Round", "Oval", "Runner", "Custom shape"] as const;
const colours = [
  { name: "Ivory", hex: "#E5DCCB" },
  { name: "Sand", hex: "#D3C7B2" },
  { name: "Taupe", hex: "#A99D8D" },
  { name: "Charcoal", hex: "#3A3733" },
  { name: "Sage", hex: "#8E9282" },
  { name: "Clay", hex: "#B08A72" },
  { name: "Indigo", hex: "#5E6A84" },
] as const;
const materials = ["Wool", "Silk", "Cotton", "Jute", "Viscose", "Blend or other"] as const;
const constructions = ["Hand-knotted", "Hand-tufted", "Hand-woven", "Hand loom", "Tibetan", "Tufted", "Not sure yet"] as const;
const textures = ["Smooth", "Textured", "Sculpted", "Shaggy"] as const;
const piles = ["Low", "Medium", "High", "Flat weave"] as const;
const applications = ["Residential", "Hospitality", "Commercial", "Other"] as const;
const units = ["cm", "ft", "m"] as const;

interface Spec {
  width: string;
  length: string;
  unit: (typeof units)[number];
  shape: (typeof shapes)[number];
  colour: (typeof colours)[number]["name"];
  material: (typeof materials)[number];
  construction: (typeof constructions)[number];
  texture: (typeof textures)[number];
  pile: (typeof piles)[number];
  application: (typeof applications)[number];
}

const initial: Spec = {
  width: "",
  length: "",
  unit: "cm",
  shape: "Rectangle",
  colour: "Sand",
  material: "Wool",
  construction: "Hand-knotted",
  texture: "Smooth",
  pile: "Medium",
  application: "Residential",
};

function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="label mb-4 text-ink-soft">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="relative">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="peer sr-only" />
            <span className="inline-flex min-h-11 cursor-pointer items-center border border-charcoal/30 px-4 text-[14px] transition-colors duration-300 hover:border-charcoal peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-ivory peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Preview({ spec }: { spec: Spec }) {
  const uid = useId().replace(/:/g, "");
  const w = parseFloat(spec.width);
  const l = parseFloat(spec.length);
  const dimRatio = w > 0 && l > 0 ? Math.min(4.5, Math.max(0.22, w / l)) : 0;

  let ratio: number;
  switch (spec.shape) {
    case "Square":
    case "Round":
      ratio = 1;
      break;
    case "Runner":
      ratio = dimRatio && (dimRatio > 2 || dimRatio < 0.5) ? dimRatio : 3.4;
      break;
    case "Custom shape":
      ratio = 1.25;
      break;
    default:
      ratio = dimRatio || 1.35;
  }
  const maxW = 300;
  const maxH = 176;
  const rw = Math.min(maxW, maxH * ratio);
  const rh = rw / ratio;
  const cx = 200;
  const cy = 116;
  const x = cx - rw / 2;
  const y = cy - rh / 2;

  const fill = colours.find((c) => c.name === spec.colour)?.hex ?? "#D3C7B2";
  const thickness = { Low: 2, Medium: 5, High: 9, "Flat weave": 1 }[spec.pile];

  const shapePath = (dy = 0) => {
    switch (spec.shape) {
      case "Round":
        return <circle cx={cx} cy={cy + dy} r={rw / 2} />;
      case "Oval":
        return <ellipse cx={cx} cy={cy + dy} rx={rw / 2} ry={rh / 2} />;
      case "Custom shape": {
        const p = (fx: number, fy: number) => `${x + rw * fx},${y + rh * fy + dy}`;
        return (
          <path
            d={`M${p(0.08, 0.5)} C${p(0.02, 0.2)} ${p(0.28, 0.02)} ${p(0.5, 0.08)} S${p(0.98, 0.22)} ${p(0.94, 0.55)} S${p(0.7, 0.98)} ${p(0.45, 0.92)} S${p(0.14, 0.86)} ${p(0.08, 0.5)}z`}
          />
        );
      }
      default:
        return <rect x={x} y={y + dy} width={rw} height={rh} />;
    }
  };

  const pattern =
    spec.texture === "Shaggy"
      ? "shag"
      : spec.construction === "Hand-knotted" || spec.construction === "Tibetan"
        ? "knot"
        : spec.construction === "Hand-woven" || spec.construction === "Hand loom"
          ? "weave"
          : spec.construction === "Hand-tufted" || spec.construction === "Tufted"
            ? "tuft"
            : null;

  const dims = w > 0 && l > 0 ? `${spec.width} × ${spec.length} ${spec.unit}` : "Dimensions to be specified";

  return (
    <figure>
      <svg viewBox="0 0 400 260" className="h-auto w-full bg-[#E9E3D6]" role="img" aria-label={`Illustrative preview: ${spec.shape.toLowerCase()} carpet in ${spec.colour.toLowerCase()}, ${spec.construction.toLowerCase()}, ${spec.texture.toLowerCase()} texture`}>
        <defs>
          <pattern id={`${uid}-knot`} width="8" height="6" patternUnits="userSpaceOnUse">
            <rect y="5" width="8" height="1" fill="#000" opacity="0.16" />
            <rect x="7" width="1" height="6" fill="#000" opacity="0.08" />
          </pattern>
          <pattern id={`${uid}-tuft`} width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="2.1" fill="#fff" opacity="0.2" />
            <circle cx="3" cy="3.6" r="2.1" fill="#000" opacity="0.1" />
          </pattern>
          <pattern id={`${uid}-weave`} width="8" height="6" patternUnits="userSpaceOnUse">
            <rect width="8" height="3" fill="#000" opacity="0.12" />
            <rect x="0" y="3" width="3" height="3" fill="#fff" opacity="0.14" />
          </pattern>
          <pattern id={`${uid}-shag`} width="9" height="9" patternUnits="userSpaceOnUse">
            <path d="M1 8 L3 1 M6 9 L8 3 M4 6 L5 2" stroke="#fff" strokeWidth="1.1" opacity="0.35" fill="none" />
            <path d="M0 5 L1 0 M5 8 L6 4" stroke="#000" strokeWidth="1.1" opacity="0.22" fill="none" />
          </pattern>
        </defs>
        <ellipse cx={cx} cy={cy + rh / 2 + 9} rx={rw * 0.52} ry={6} fill="#000" opacity="0.1" />
        <g fill="#000" opacity="0.22">{shapePath(thickness)}</g>
        <g fill={fill}>{shapePath()}</g>
        {pattern && <g fill={`url(#${uid}-${pattern})`}>{shapePath()}</g>}
        {spec.pile !== "Flat weave" && spec.shape !== "Custom shape" && (
          <g fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1">
            {spec.shape === "Round" ? (
              <circle cx={cx} cy={cy} r={rw / 2 - 8} />
            ) : spec.shape === "Oval" ? (
              <ellipse cx={cx} cy={cy} rx={rw / 2 - 8} ry={rh / 2 - 8} />
            ) : (
              <rect x={x + 8} y={y + 8} width={Math.max(0, rw - 16)} height={Math.max(0, rh - 16)} />
            )}
          </g>
        )}
        <text x="200" y="250" textAnchor="middle" fontFamily="Inter Variable, Inter, sans-serif" fontSize="11" fill="#55504A">
          {dims}
        </text>
      </svg>
      <figcaption className="mt-3 text-[13px] text-ink-soft">Illustrative preview of your choices. It is not a rendering of a finished carpet.</figcaption>
    </figure>
  );
}

export function CustomStudio() {
  const [spec, setSpec] = useState<Spec>(initial);
  const set = <K extends keyof Spec>(k: K) => (v: Spec[K]) => setSpec((s) => ({ ...s, [k]: v }));

  const sizeText = parseFloat(spec.width) > 0 && parseFloat(spec.length) > 0 ? `${spec.width} × ${spec.length} ${spec.unit}` : "";

  const specSummary = [
    `Size: ${sizeText || "to be specified"}`,
    `Shape: ${spec.shape}`,
    `Colour direction: ${spec.colour}`,
    `Material: ${spec.material}`,
    `Construction: ${spec.construction}`,
    `Texture: ${spec.texture}`,
    `Pile: ${spec.pile}`,
    `Application: ${spec.application}`,
  ].join("\n");
  const waMessage = `Hello, I would like to discuss a custom carpet with this specification:\n\n${specSummary}`;
  const emailBody = `Hello,\n\nI would like to discuss a custom carpet with this specification:\n\n${specSummary}\n\n`;

  const rows: [string, string][] = [
    ["Size", sizeText || "To be specified"],
    ["Shape", spec.shape],
    ["Colour", spec.colour],
    ["Material", spec.material],
    ["Construction", spec.construction],
    ["Texture", spec.texture],
    ["Pile", spec.pile],
    ["Application", spec.application],
  ];

  return (
    <>
      <section aria-labelledby="spec-title" className="border-t border-charcoal/15 py-20 md:py-28">
        <div className="mx-auto max-w-page px-5 sm:px-8 lg:px-14">
          <h2 id="spec-title" className="t-h2 max-w-[18ch]">
            Build your specification
          </h2>
          <p className="mt-6 max-w-[52ch] text-ink-soft">
            Choose a starting point for each element. These are the details we discuss with every custom project, and availability is confirmed by our team.
          </p>

          <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-12 lg:col-span-7">
              <fieldset className="min-w-0">
                <legend className="label mb-4 text-ink-soft">Size</legend>
                <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
                  <div className="w-28">
                    <label htmlFor="spec-w" className="text-[13px] text-ink-soft">
                      Width
                    </label>
                    <input id="spec-w" inputMode="decimal" className="field" value={spec.width} onChange={(e) => set("width")(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="240" />
                  </div>
                  <div className="w-28">
                    <label htmlFor="spec-l" className="text-[13px] text-ink-soft">
                      Length
                    </label>
                    <input id="spec-l" inputMode="decimal" className="field" value={spec.length} onChange={(e) => set("length")(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="300" />
                  </div>
                  <div className="w-24">
                    <label htmlFor="spec-u" className="text-[13px] text-ink-soft">
                      Unit
                    </label>
                    <select id="spec-u" className="field" value={spec.unit} onChange={(e) => set("unit")(e.target.value as Spec["unit"])}>
                      {units.map((u) => (
                        <option key={u}>{u}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </fieldset>

              <Choice legend="Shape" name="shape" options={shapes} value={spec.shape} onChange={set("shape")} />

              <fieldset className="min-w-0">
                <legend className="label mb-4 text-ink-soft">Colour direction</legend>
                <div className="flex flex-wrap gap-3">
                  {colours.map((c) => (
                    <label key={c.name} className="relative">
                      <input type="radio" name="colour" value={c.name} checked={spec.colour === c.name} onChange={() => set("colour")(c.name)} className="peer sr-only" />
                      <span
                        className="flex h-12 w-12 cursor-pointer items-center justify-center border border-charcoal/20 transition-transform duration-300 hover:scale-105 peer-checked:ring-1 peer-checked:ring-charcoal peer-checked:ring-offset-2 peer-checked:ring-offset-ivory peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4"
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      >
                        <span className="sr-only">{c.name}</span>
                        {spec.colour === c.name && <Check size={16} strokeWidth={1.5} color={["Charcoal", "Indigo", "Sage", "Clay"].includes(c.name) ? "#F4F0E8" : "#171717"} aria-hidden="true" />}
                      </span>
                    </label>
                  ))}
                </div>
                <p className="mt-3 text-[13px] text-ink-soft">Exact colours and references are agreed with you during development.</p>
              </fieldset>

              <Choice legend="Material" name="material" options={materials} value={spec.material} onChange={set("material")} />
              <Choice legend="Construction" name="construction" options={constructions} value={spec.construction} onChange={set("construction")} />
              <Choice legend="Texture" name="texture" options={textures} value={spec.texture} onChange={set("texture")} />
              <Choice legend="Pile" name="pile" options={piles} value={spec.pile} onChange={set("pile")} />
              <Choice legend="Application" name="application" options={applications} value={spec.application} onChange={set("application")} />
            </div>

            <aside className="lg:col-span-5" aria-label="Specification summary">
              <div className="lg:sticky lg:top-28">
                <Preview spec={spec} />
                <dl className="mt-8 divide-y divide-charcoal/15 border-y border-charcoal/15 text-[15px]">
                  {rows.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-6 py-3">
                      <dt className="text-ink-soft">{k}</dt>
                      <dd className="text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
                <ContactButtons
                  className="mt-8"
                  waMessage={waMessage}
                  waValue="Send this specification"
                  emailHref={emailUrl("Custom carpet enquiry", emailBody)}
                  emailValue="Send this specification"
                />
                <p className="mt-4 text-[13px] text-ink-soft">
                  Opens WhatsApp or your email app with this specification filled in, ready to send.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
