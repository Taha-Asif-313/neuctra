"use client";

import { ArrowUpRight, Code2, GraduationCap } from "lucide-react";
import products from "@/app/data/products";

/* Drawing space for the desktop hub. Every trace starts on the Neuctra chip
   and ends where a node's card begins, so the cards sit on the wire ends. */
const VB_W = 1200;
const VB_H = 520;
const CORE = { x: 600, y: 230, size: 128 };
const NODE_EDGE_LEFT = 262; // right edge of the left column of cards
const NODE_EDGE_RIGHT = 938; // left edge of the right column of cards
const NODE_TOP_BOTTOM = 446; // top edge of the bottom row of cards

const byName = Object.fromEntries(products.map((p) => [p.name, p]));
const product = (name, label) => ({
  title: name,
  label,
  image: byName[name]?.image,
  href: byName[name]?.href,
  external: true,
});

export const HUB_NODES = [
  // First so it spans the full width on phones, leaving the rest in even pairs.
  { id: "bms", side: "bottom", x: 600, d: "M600 294 V446", wide: true, ...product("Neuctra BMS", "CRM, POS & ERP in one") },
  { id: "authix", side: "left", y: 90, d: "M536 202 H470 L358 90 H262", ...product("Neuctra Authix", "Sign-in & user data") },
  { id: "ui", side: "left", y: 230, d: "M536 230 H262", ...product("Neuctra UI", "UI components") },
  { id: "notlix", side: "left", y: 370, d: "M536 258 H470 L358 370 H262", ...product("Neuctra Notlix", "Planning & notes") },
  { id: "mailer", side: "right", y: 90, d: "M664 202 H730 L842 90 H938", ...product("Neuctra Mailer", "Email delivery") },
  { id: "finance", side: "right", y: 230, d: "M664 230 H938", ...product("Neuctra Finance", "Team spending") },
  { id: "tools", side: "right", y: 370, d: "M664 258 H730 L842 370 H938", ...product("Neuctra Tools", "Online utilities") },
  { id: "services", side: "bottom", x: 340, d: "M580 294 V320 L470 430 H340 V446", title: "Custom builds", label: "Websites, stores & apps", icon: Code2, href: "/services" },
  { id: "lab", side: "bottom", x: 860, d: "M620 294 V320 L730 430 H860 V446", title: "Neuctra Lab", label: "YouTube tutorials", icon: GraduationCap, href: "/neuctra-lab" },
];

// Short dead-end traces above the chip: texture that reads as a circuit board.
export const STUBS = [
  { d: "M584 166 V122 L540 78 H412", pad: [412, 78] },
  { d: "M616 166 V122 L660 78 H788", pad: [788, 78] },
  { d: "M470 202 V160 L448 138", pad: [448, 138] },
  { d: "M730 258 V300 L752 322", pad: [752, 322] },
];

const pct = (value, total) => `${(value / total) * 100}%`;

/** Desktop: the Neuctra chip wired to everything it powers. */
export function CircuitHub({ activeId, onActivate }) {
  return (
    <div className="relative mx-auto aspect-[1200/520] w-full max-w-[1200px]">
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        className="absolute inset-0 h-full w-full overflow-visible"
        fill="none"
      >
        <g strokeLinecap="round" strokeLinejoin="round">
          {STUBS.map((stub) => (
            <g key={stub.d}>
              <path d={stub.d} strokeWidth={1.5} className="stroke-muted-foreground/25" />
              <circle cx={stub.pad[0]} cy={stub.pad[1]} r={4} className="fill-muted-foreground/30" />
            </g>
          ))}

          {HUB_NODES.map((node, index) => {
            const active = node.id === activeId;
            return (
              <g key={node.id}>
                <path
                  d={node.d}
                  strokeWidth={active ? 2.5 : 1.5}
                  className={`transition-[stroke,stroke-width] duration-500 ${
                    active ? "stroke-primary" : "stroke-muted-foreground/30"
                  }`}
                />
                {/* Current leaving the chip towards the node. */}
                <path
                  d={node.d}
                  pathLength={1}
                  strokeWidth={active ? 4 : 2.5}
                  className={`nx-comet stroke-primary transition-opacity duration-500 ${
                    active ? "opacity-100" : "opacity-45"
                  }`}
                  style={{
                    animationDuration: active ? "1.4s" : "3.2s",
                    animationDelay: `${index * -0.43}s`,
                  }}
                />
              </g>
            );
          })}
        </g>

        <CorePins />
      </svg>

      <CoreChip
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          left: pct(CORE.x, VB_W),
          top: pct(CORE.y, VB_H),
          width: pct(CORE.size, VB_W),
        }}
      />

      {HUB_NODES.map((node) => (
        <NodeCard
          key={node.id}
          node={node}
          active={node.id === activeId}
          onActivate={onActivate}
          className="absolute w-[18.5%]"
          style={nodePosition(node)}
        />
      ))}
    </div>
  );
}

/** The hero's products and services as a card grid: 2 columns on phones, 3 from sm up. */
export function CircuitHubCompact({ activeId, onActivate }) {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {HUB_NODES.map((node) => (
          <li key={node.id} className={`min-w-0 ${node.wide ? "col-span-2 sm:col-span-1" : ""}`}>
            <NodeCard
              node={node}
              active={node.id === activeId}
              onActivate={onActivate}
              compact
              className="h-full w-full"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function nodePosition(node) {
  if (node.side === "left") {
    return {
      top: pct(node.y, VB_H),
      right: pct(VB_W - NODE_EDGE_LEFT, VB_W),
      transform: "translateY(-50%)",
    };
  }
  if (node.side === "right") {
    return {
      top: pct(node.y, VB_H),
      left: pct(NODE_EDGE_RIGHT, VB_W),
      transform: "translateY(-50%)",
    };
  }
  return {
    top: pct(NODE_TOP_BOTTOM, VB_H),
    left: pct(node.x, VB_W),
    transform: "translateX(-50%)",
  };
}

function CoreChip({ className = "", style }) {
  return (
    <div aria-hidden="true" className={`aspect-square ${className}`} style={style}>
      <span className="nx-pulse absolute inset-0 rounded-[22%] border border-primary/60" />
      <div className="nx-frame relative flex h-full w-full items-center justify-center rounded-[22%] border border-primary/30 bg-card">
        <img src="/logo.png" alt="" className="h-[58%] w-[58%] rounded-[18%] object-contain" />
      </div>
    </div>
  );
}

/** Small metal pins along the chip's edges, drawn in the SVG's own units. */
function CorePins() {
  const half = CORE.size / 2;
  const left = CORE.x - half;
  const top = CORE.y - half;
  const offsets = [0.22, 0.4, 0.6, 0.78].map((t) => t * CORE.size);

  return (
    <g className="fill-muted-foreground/40">
      {offsets.map((o) => (
        <g key={o}>
          <rect x={left - 7} y={top + o - 2} width={7} height={4} rx={1} />
          <rect x={left + CORE.size} y={top + o - 2} width={7} height={4} rx={1} />
          <rect x={left + o - 2} y={top - 7} width={4} height={7} rx={1} />
          <rect x={left + o - 2} y={top + CORE.size} width={4} height={7} rx={1} />
        </g>
      ))}
    </g>
  );
}

export function NodeCard({ node, active, onActivate, compact = false, className = "", style }) {
  const Icon = node.icon;
  const linkProps = node.external
    ? { href: node.href, target: "_blank", rel: "noopener noreferrer" }
    : { href: node.href };

  return (
    <a
      {...linkProps}
      onPointerEnter={() => onActivate(node.id)}
      onFocus={() => onActivate(node.id)}
      className={`group flex min-h-11 min-w-0 items-center gap-3 rounded-xl border bg-card px-3 py-2.5 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        active ? "border-primary/60" : "border-border hover:border-primary/40"
      } ${className}`}
      style={style}
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-lg border bg-background transition-colors duration-300 ${
          compact ? "h-8 w-8" : "h-9 w-9"
        } ${active ? "border-primary/40 text-primary" : "border-border text-secondary"}`}
      >
        {Icon ? (
          <Icon size={17} aria-hidden="true" />
        ) : (
          <img src={node.image} alt="" className="h-5 w-5 rounded object-contain" />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
          <span className={compact ? "leading-snug" : "truncate"}>{node.title}</span>
          {active && (
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="nx-pulse absolute inset-0 rounded-full bg-primary" />
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
          )}
        </span>
        <span className={`block text-xs text-muted-foreground ${compact ? "mt-0.5 leading-snug" : "truncate"}`}>
          {node.label}
        </span>
      </span>
      {!compact && (
        <ArrowUpRight
          size={15}
          aria-hidden="true"
          className="shrink-0 text-muted-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
    </a>
  );
}
