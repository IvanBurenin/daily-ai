import React, { useEffect, useId, useRef, useState } from "react";
import { Minus, Move, Plus, RotateCcw, Sprout } from "lucide-react";

type Labels = {
  label: string;
  badge: string;
  hint: string;
  hintTouch: string;
  zoomIn: string;
  zoomOut: string;
  reset: string;
  controls: string;
  keyboard: string;
};

type ObjectKind =
  | "oak"
  | "birch"
  | "pine"
  | "tree"
  | "bush"
  | "daisy"
  | "tulip"
  | "lavender"
  | "bench"
  | "lantern"
  | "birdbath"
  | "stones"
  | "cat"
  | "reeds"
  | "lily";

type GardenObject = {
  kind: ObjectKind;
  x: number;
  z: number;
  scale?: number;
  flower?: boolean;
};

type Point = { x: number; y: number };

const TILE = 32;
const CX = 320;
const CY = 296;
const DEFAULT_YAW = Math.PI / 4;
const DEFAULT_PITCH = 0.56;
const MIN_PITCH = 0.34;
const MAX_PITCH = 0.86;
const MIN_ZOOM = 0.8;
const MAX_ZOOM = 2;

const MAP = [
  "GGGGGGGGGGGG",
  "GGGGGGGGGGGG",
  "GGWWGGGGSSGG",
  "GGWWGGGGSSGG",
  "GGGGGGGGGGGG",
  "PPPPPPPPPPPP",
  "GGGGGPGGGGGG",
  "GGGGGPGGGGGG",
  "GGSSGPGGGGGG",
  "GGSSGPGGGGGG",
  "GGGGGPGGGGGG",
  "GGGGGPGGGGGG",
];

const GRASS = ["#6f9a54", "#739f58", "#6b9551"];

const OBJECTS: GardenObject[] = [
  { kind: "oak", x: -1.5, z: -3.5, scale: 1.2 },
  { kind: "birch", x: 3.5, z: -4.5, scale: 1 },
  { kind: "pine", x: -4.5, z: 1.2, scale: 0.95 },
  { kind: "tree", x: -4.5, z: 4.8, scale: 0.85 },
  { kind: "bush", x: -4.5, z: -1.5, scale: 1 },
  { kind: "bush", x: 0.5, z: -4.5, scale: 0.9 },
  { kind: "bush", x: 4.5, z: 1.2, scale: 1 },
  { kind: "bush", x: -1.5, z: 4.5, scale: 0.95 },
  { kind: "bush", x: -3, z: 1, scale: 0.8 },
  { kind: "daisy", x: 2.7, z: -3, scale: 1 },
  { kind: "daisy", x: 3.5, z: -3.4, scale: 0.85 },
  { kind: "tulip", x: 3.1, z: -2.5, scale: 1 },
  { kind: "daisy", x: -3.4, z: 2.8, scale: 0.9 },
  { kind: "tulip", x: -2.7, z: 3.2, scale: 1 },
  { kind: "lavender", x: -3.2, z: 3.7, scale: 0.9 },
  { kind: "bench", x: 1.5, z: 1.5, scale: 1 },
  { kind: "lantern", x: -1.6, z: 1.6, scale: 1 },
  { kind: "birdbath", x: 4.5, z: -1.5, scale: 1 },
  { kind: "stones", x: 3.8, z: 4.6, scale: 1 },
  { kind: "cat", x: 2.6, z: 1, scale: 0.7 },
  { kind: "reeds", x: -2.2, z: -3.8, scale: 0.9 },
  { kind: "lily", x: -3.2, z: -3.2, scale: 1, flower: true },
  { kind: "lily", x: -2.7, z: -2.8, scale: 0.85 },
];

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

function project(
  x: number,
  z: number,
  yaw: number,
  pitch: number,
  height = 0,
) {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const rx = x * cosY - z * sinY;
  const rz = x * sinY + z * cosY;
  return {
    x: CX + rx * TILE,
    y: CY + (rz * Math.sin(pitch) - height * Math.cos(pitch)) * TILE,
    depth: rz,
  };
}

function tilePoints(i: number, j: number, yaw: number, pitch: number) {
  const x0 = i - 6;
  const z0 = j - 6;
  return [
    project(x0, z0, yaw, pitch),
    project(x0 + 1, z0, yaw, pitch),
    project(x0 + 1, z0 + 1, yaw, pitch),
    project(x0, z0 + 1, yaw, pitch),
  ];
}

function toPoints(points: Point[]) {
  return points
    .map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`)
    .join(" ");
}

function insetPoints(points: Point[], factor: number) {
  const cx = points.reduce((sum, point) => sum + point.x, 0) / points.length;
  const cy = points.reduce((sum, point) => sum + point.y, 0) / points.length;
  return points.map((point) => ({
    x: cx + (point.x - cx) * factor,
    y: cy + (point.y - cy) * factor,
  }));
}

function GroundTile({
  i,
  j,
  yaw,
  pitch,
}: {
  i: number;
  j: number;
  yaw: number;
  pitch: number;
}) {
  const points = tilePoints(i, j, yaw, pitch);
  const type = MAP[j][i];

  if (type === "W") {
    return (
      <g>
        <polygon points={toPoints(points)} fill="#3b7a8e" />
        <polygon points={toPoints(insetPoints(points, 0.86))} fill="#4f93a8" />
        <polygon
          points={toPoints(insetPoints(points, 0.56))}
          fill="#69aec1"
          opacity="0.45"
        />
      </g>
    );
  }

  if (type === "P") {
    return (
      <g>
        <polygon points={toPoints(points)} fill="#c7b48e" />
        <polygon points={toPoints(insetPoints(points, 0.84))} fill="#d6c6a2" />
      </g>
    );
  }

  if (type === "S") {
    return (
      <g>
        <polygon points={toPoints(points)} fill="#6a5038" />
        <polygon points={toPoints(insetPoints(points, 0.82))} fill="#7b5f42" />
      </g>
    );
  }

  return (
    <polygon
      points={toPoints(points)}
      fill={GRASS[(i * 3 + j * 5) % GRASS.length]}
    />
  );
}

function Oak() {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="32" ry="10" fill="rgba(12,24,15,0.24)" />
      <path
        d="M-8 0 C-7 -16 -6 -34 -5 -50 L6 -50 C7 -34 9 -16 10 0 Z"
        fill="#8a6a4a"
      />
      <path
        d="M2 0 C3 -16 4 -34 5 -50 L6 -50 C7 -34 9 -16 10 0 Z"
        fill="#6d5137"
        opacity="0.65"
      />
      <path
        d="M-4 -44 C-13 -56 -21 -64 -29 -70 M4 -46 C13 -56 21 -64 27 -70"
        fill="none"
        stroke="#6d5137"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="-24" cy="-74" r="24" fill="#4f7f50" />
      <circle cx="22" cy="-76" r="25" fill="#4f7f50" />
      <circle cx="-2" cy="-94" r="31" fill="#5d8c56" />
      <circle cx="-18" cy="-84" r="22" fill="#6f9a54" />
      <circle cx="16" cy="-88" r="21" fill="#6f9a54" />
      <circle cx="0" cy="-110" r="18" fill="#8fb06a" />
      <circle cx="-26" cy="-66" r="14" fill="#6f9a54" opacity="0.8" />
      <circle cx="27" cy="-68" r="15" fill="#5d8c56" opacity="0.9" />
      <circle cx="-8" cy="-100" r="6" fill="#8fb06a" opacity="0.85" />
      <circle cx="13" cy="-82" r="4" fill="#c9973b" />
      <circle cx="-20" cy="-84" r="3.5" fill="#c9973b" />
      <circle cx="4" cy="-64" r="3" fill="#fbf7ec" opacity="0.8" />
    </g>
  );
}

function Birch() {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="20" ry="7" fill="rgba(12,24,15,0.22)" />
      <path
        d="M-4 0 C-3 -20 -3 -40 -2 -62 L4 -62 C5 -40 5 -20 6 0 Z"
        fill="#e8e2d2"
      />
      <path
        d="M2 0 C3 -20 3 -40 4 -62 L4 -62 C5 -40 5 -20 6 0 Z"
        fill="#cfc7b4"
        opacity="0.6"
      />
      <path
        d="M-2 -14 h5 M-1 -30 h5 M-2 -46 h6"
        stroke="#6d5137"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M0 -58 C-10 -68 -17 -76 -23 -80 M2 -60 C10 -68 17 -74 23 -78"
        fill="none"
        stroke="#8a6a4a"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="-17" cy="-86" r="20" fill="#6f9a54" />
      <circle cx="17" cy="-84" r="21" fill="#5d8c56" />
      <circle cx="0" cy="-102" r="24" fill="#8fb06a" />
      <circle cx="-7" cy="-94" r="13" fill="#8fb06a" opacity="0.7" />
      <circle cx="10" cy="-92" r="4" fill="#fbf7ec" opacity="0.9" />
    </g>
  );
}

function Pine() {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="24" ry="8" fill="rgba(12,24,15,0.24)" />
      <path d="M-4 0 L-3 -34 L3 -34 L4 0 Z" fill="#8a6a4a" />
      <path d="M0 -112 L-25 -62 L25 -62 Z" fill="#3f6b45" />
      <path d="M0 -88 L-31 -38 L31 -38 Z" fill="#4f7f50" />
      <path d="M0 -64 L-38 -8 L38 -8 Z" fill="#5d8c56" />
      <path d="M0 -112 L-8 -98 L8 -98 Z" fill="#8fb06a" opacity="0.45" />
      <path d="M0 -88 L-10 -72 L10 -72 Z" fill="#8fb06a" opacity="0.35" />
      <path d="M0 -64 L-12 -48 L12 -48 Z" fill="#8fb06a" opacity="0.3" />
    </g>
  );
}

function SmallTree() {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="20" ry="6" fill="rgba(12,24,15,0.22)" />
      <path d="M-3 0 L-2 -34 L2 -34 L3 0 Z" fill="#8a6a4a" />
      <circle cx="-14" cy="-48" r="19" fill="#4f7f50" />
      <circle cx="14" cy="-50" r="18" fill="#5d8c56" />
      <circle cx="0" cy="-64" r="20" fill="#6f9a54" />
      <circle cx="-5" cy="-58" r="8" fill="#8fb06a" opacity="0.7" />
      <circle cx="12" cy="-42" r="3" fill="#c9973b" />
    </g>
  );
}

function Bush() {
  return (
    <g>
      <ellipse cx="0" cy="1" rx="20" ry="6" fill="rgba(12,24,15,0.22)" />
      <circle cx="-12" cy="-12" r="13" fill="#4f7f50" />
      <circle cx="8" cy="-14" r="15" fill="#5d8c56" />
      <circle cx="-2" cy="-23" r="13" fill="#6f9a54" />
      <circle cx="15" cy="-7" r="9" fill="#4f7f50" />
      <circle cx="-8" cy="-20" r="4" fill="#8fb06a" opacity="0.7" />
      <circle cx="6" cy="-12" r="2.5" fill="#c9973b" />
    </g>
  );
}

function Daisy({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-3.8"
          rx="2.4"
          ry="4"
          fill="#fbf7ec"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle r="2.6" fill="#c9973b" />
    </g>
  );
}

function DaisyCluster() {
  return (
    <g>
      <ellipse cx="0" cy="1" rx="17" ry="5" fill="rgba(12,24,15,0.2)" />
      <path
        d="M-8 0 C-9 -10 -11 -18 -13 -24 M2 0 C2 -12 3 -20 4 -28 M10 0 C11 -8 12 -16 14 -22"
        fill="none"
        stroke="#4f7f50"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <ellipse
        cx="-13"
        cy="-10"
        rx="4"
        ry="2"
        fill="#6f9a54"
        transform="rotate(-30 -13 -10)"
      />
      <ellipse
        cx="6"
        cy="-12"
        rx="4"
        ry="2"
        fill="#6f9a54"
        transform="rotate(25 6 -12)"
      />
      <Daisy x={-13} y={-26} />
      <Daisy x={4} y={-30} scale={0.9} />
      <Daisy x={14} y={-24} scale={0.8} />
    </g>
  );
}

function Tulip({
  x,
  y,
  scale = 1,
  color = "#a9573f",
}: {
  x: number;
  y: number;
  scale?: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M-3.5 0 C-4 -5 -2 -8 0 -8 C2 -8 4 -5 3.5 0 C2 2 -2 2 -3.5 0 Z"
        fill={color}
      />
      <path
        d="M-1 -7 C-1 -5 1 -5 1 -7"
        fill="none"
        stroke="#fbf7ec"
        strokeWidth="0.8"
        opacity="0.5"
      />
    </g>
  );
}

function TulipCluster() {
  return (
    <g>
      <ellipse cx="0" cy="1" rx="16" ry="5" fill="rgba(12,24,15,0.2)" />
      <path
        d="M-9 0 C-9 -8 -10 -12 -11 -14 M1 0 L1 -18 M10 0 C10 -8 11 -12 12 -16"
        fill="none"
        stroke="#4f7f50"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <ellipse
        cx="-8"
        cy="-6"
        rx="4"
        ry="2"
        fill="#6f9a54"
        transform="rotate(-25 -8 -6)"
      />
      <ellipse
        cx="8"
        cy="-8"
        rx="4"
        ry="2"
        fill="#6f9a54"
        transform="rotate(25 8 -8)"
      />
      <Tulip x={-11} y={-14} scale={0.9} color="#a9573f" />
      <Tulip x={1} y={-18} scale={1} color="#c9973b" />
      <Tulip x={12} y={-16} scale={0.85} color="#a9573f" />
    </g>
  );
}

function Lavender() {
  return (
    <g>
      <ellipse cx="0" cy="1" rx="16" ry="5" fill="rgba(12,24,15,0.2)" />
      {[-8, 0, 8].map((x, index) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path
            d={`M0 0 C${index === 1 ? -1 : 1} -10 ${
              index === 1 ? -2 : 2
            } -18 0 -26`}
            fill="none"
            stroke="#4f7f50"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {[-20, -23, -26].map((y) => (
            <ellipse
              key={y}
              cx={index === 1 ? -1 : 1}
              cy={y}
              rx="2.4"
              ry="3.4"
              fill="#9b82c6"
            />
          ))}
        </g>
      ))}
      <ellipse
        cx="-6"
        cy="-6"
        rx="4"
        ry="2"
        fill="#6f9a54"
        transform="rotate(-25 -6 -6)"
      />
      <ellipse
        cx="7"
        cy="-8"
        rx="4"
        ry="2"
        fill="#6f9a54"
        transform="rotate(25 7 -8)"
      />
    </g>
  );
}

function Bench() {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="30" ry="7" fill="rgba(12,24,15,0.24)" />
      <path d="M-24 0 L-22 -18 L-18 -18 L-19 0 Z" fill="#7d5735" />
      <path d="M18 0 L19 -18 L23 -18 L24 0 Z" fill="#7d5735" />
      <path d="M-30 -20 L30 -20 L27 -14 L-27 -14 Z" fill="#a97a4e" />
      <path d="M-30 -20 L30 -20 L30 -23 L-30 -23 Z" fill="#b98a58" />
      <path d="M-26 -23 L-24 -44 L-20 -44 L-22 -23 Z" fill="#7d5735" />
      <path d="M20 -23 L22 -44 L26 -44 L24 -23 Z" fill="#7d5735" />
      <path d="M-28 -42 L28 -42 L28 -38 L-28 -38 Z" fill="#a97a4e" />
      <path
        d="M-28 -36 L28 -36 L28 -32 L-28 -32 Z"
        fill="#a97a4e"
        opacity="0.9"
      />
      <path d="M-28 -44 L28 -44 L28 -42 L-28 -42 Z" fill="#b98a58" />
    </g>
  );
}

function Lantern() {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="14" ry="5" fill="rgba(12,24,15,0.22)" />
      <circle cx="0" cy="-54" r="24" fill="#f2c96a" opacity="0.12" />
      <path d="M-2 0 L-2 -44 L2 -44 L2 0 Z" fill="#2b3a2e" />
      <path d="M-8 -44 L8 -44 L8 -48 L-8 -48 Z" fill="#2b3a2e" />
      <path d="M-8 -48 L-6 -66 L6 -66 L8 -48 Z" fill="#f2c96a" opacity="0.85" />
      <path d="M-9 -48 L9 -48 L9 -50 L-9 -50 Z" fill="#1f2b22" />
      <path d="M-7 -66 L7 -66 L4 -72 L-4 -72 Z" fill="#1f2b22" />
      <path d="M-3 -72 L3 -72 L0 -77 Z" fill="#1f2b22" />
      <path
        d="M-3 -58 L3 -58"
        stroke="#fff3cd"
        strokeWidth="1.5"
        opacity="0.7"
      />
    </g>
  );
}

function Birdbath() {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="17" ry="5" fill="rgba(12,24,15,0.22)" />
      <path d="M-4 0 L-6 -24 L6 -24 L4 0 Z" fill="#cbc4b2" />
      <ellipse cx="0" cy="-26" rx="20" ry="7" fill="#cbc4b2" />
      <ellipse cx="0" cy="-27" rx="15" ry="4.5" fill="#5c9fb4" />
      <ellipse cx="-4" cy="-28" rx="5" ry="1.5" fill="#97c5d3" opacity="0.8" />
    </g>
  );
}

function Stones() {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="15" ry="5" fill="rgba(12,24,15,0.22)" />
      <ellipse cx="-3" cy="-6" rx="12" ry="7" fill="#b9b2a0" />
      <ellipse cx="4" cy="-14" rx="9" ry="6" fill="#cbc4b2" />
      <ellipse cx="-1" cy="-21" rx="7" ry="5" fill="#d8d1bf" />
      <ellipse cx="-5" cy="-8" rx="3" ry="2" fill="#d8d1bf" opacity="0.6" />
    </g>
  );
}

function Cat() {
  return (
    <g>
      <ellipse cx="0" cy="1" rx="12" ry="4" fill="rgba(12,24,15,0.22)" />
      <path
        d="M-9 -8 C-14 -14 -12 -20 -8 -22"
        fill="none"
        stroke="#c9973b"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse cx="0" cy="-10" rx="10" ry="8" fill="#c9973b" />
      <circle cx="8" cy="-20" r="7" fill="#d8a34a" />
      <path d="M4 -25 L5 -31 L9 -27 Z" fill="#d8a34a" />
      <path d="M12 -27 L14 -32 L16 -26 Z" fill="#d8a34a" />
      <circle cx="6" cy="-20" r="0.9" fill="#2b2b2b" />
      <circle cx="10" cy="-20" r="0.9" fill="#2b2b2b" />
      <path
        d="M8 -18 L7 -16 M8 -18 L9 -16"
        stroke="#2b2b2b"
        strokeWidth="0.6"
      />
      <path
        d="M-6 -12 L-6 -6 M0 -12 L0 -6"
        stroke="#6d5137"
        strokeWidth="1.2"
        opacity="0.5"
      />
    </g>
  );
}

function Lily({ flower = false }: { flower?: boolean }) {
  return (
    <g>
      <ellipse cx="0" cy="0" rx="10" ry="4" fill="#4f8a5b" />
      <path d="M0 0 L7 -2 L6 2 Z" fill="#5c9fb4" opacity="0.8" />
      {flower ? (
        <g transform="translate(0 -3)">
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cx="0"
              cy="-2.4"
              rx="1.8"
              ry="2.8"
              fill="#fbf7ec"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle r="1.6" fill="#c9973b" />
        </g>
      ) : null}
    </g>
  );
}

function Reeds() {
  return (
    <g>
      <path
        d="M-6 0 C-8 -12 -7 -24 -5 -34 M0 0 C0 -14 1 -28 2 -38 M6 0 C8 -10 8 -22 7 -30"
        fill="none"
        stroke="#4f7f50"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <ellipse cx="-5" cy="-36" rx="2" ry="5" fill="#6d5137" />
      <ellipse cx="2" cy="-40" rx="2" ry="5" fill="#6d5137" />
      <ellipse cx="7" cy="-32" rx="2" ry="4" fill="#6d5137" />
    </g>
  );
}

function Butterfly({ tone }: { tone: "marigold" | "cream" }) {
  const fill = tone === "marigold" ? "#c9973b" : "#fbf7ec";
  return (
    <g>
      <g className="garden-butterfly-wing garden-butterfly-wing--left">
        <ellipse cx="-4" cy="-4" rx="4.5" ry="6" fill={fill} />
      </g>
      <g className="garden-butterfly-wing garden-butterfly-wing--right">
        <ellipse cx="4" cy="-4" rx="4.5" ry="6" fill={fill} />
      </g>
      <ellipse cx="0" cy="0" rx="1.2" ry="5" fill="#3a2c1e" />
      <path
        d="M-1 -5 C-2 -8 -4 -9 -5 -9 M1 -5 C2 -8 4 -9 5 -9"
        fill="none"
        stroke="#3a2c1e"
        strokeWidth="0.7"
      />
    </g>
  );
}

function ObjectView({
  kind,
  flower,
}: {
  kind: ObjectKind;
  flower?: boolean;
}) {
  switch (kind) {
    case "oak":
      return <Oak />;
    case "birch":
      return <Birch />;
    case "pine":
      return <Pine />;
    case "tree":
      return <SmallTree />;
    case "bush":
      return <Bush />;
    case "daisy":
      return <DaisyCluster />;
    case "tulip":
      return <TulipCluster />;
    case "lavender":
      return <Lavender />;
    case "bench":
      return <Bench />;
    case "lantern":
      return <Lantern />;
    case "birdbath":
      return <Birdbath />;
    case "stones":
      return <Stones />;
    case "cat":
      return <Cat />;
    case "reeds":
      return <Reeds />;
    case "lily":
      return <Lily flower={flower} />;
    default:
      return null;
  }
}

export function GardenSim({ labels }: { labels: Labels }) {
  const [yaw, setYaw] = useState(DEFAULT_YAW);
  const [pitch, setPitch] = useState(DEFAULT_PITCH);
  const [zoom, setZoom] = useState(1);
  const [dragging, setDragging] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    x: number;
    y: number;
    yaw: number;
    pitch: number;
  } | null>(null);
  const hintId = useId();

  const clampPitch = (value: number) => clamp(value, MIN_PITCH, MAX_PITCH);
  const clampZoom = (value: number) => clamp(value, MIN_ZOOM, MAX_ZOOM);

  useEffect(() => {
    const node = canvasRef.current;
    if (!node) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      setZoom((value) => clampZoom(value * Math.exp(-event.deltaY * 0.0015)));
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, []);

  const changeZoom = (factor: number) =>
    setZoom((value) => clampZoom(value * factor));

  const resetView = () => {
    setYaw(DEFAULT_YAW);
    setPitch(DEFAULT_PITCH);
    setZoom(1);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const node = event.currentTarget;
    node.setPointerCapture(event.pointerId);
    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      yaw,
      pitch,
    };
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    setYaw(drag.yaw + dx * 0.009);
    setPitch(clampPitch(drag.pitch - dy * 0.0035));
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = Math.PI / 12;
    switch (event.key) {
      case "ArrowLeft":
        setYaw((value) => value - step);
        event.preventDefault();
        break;
      case "ArrowRight":
        setYaw((value) => value + step);
        event.preventDefault();
        break;
      case "ArrowUp":
        setPitch((value) => clampPitch(value + 0.05));
        event.preventDefault();
        break;
      case "ArrowDown":
        setPitch((value) => clampPitch(value - 0.05));
        event.preventDefault();
        break;
      case "+":
      case "=":
        setZoom((value) => clampZoom(value * 1.15));
        event.preventDefault();
        break;
      case "-":
      case "_":
        setZoom((value) => clampZoom(value / 1.15));
        event.preventDefault();
        break;
      case "0":
        resetView();
        event.preventDefault();
        break;
      default:
        break;
    }
  };

  const objects = OBJECTS.map((object) => ({
    ...object,
    point: project(object.x, object.z, yaw, pitch),
  })).sort((a, b) => a.point.depth - b.point.depth);

  const butterflies = [
    { x: -1, z: 0, height: 1.6, tone: "marigold" as const, scale: 1 },
    { x: 3, z: 2, height: 1.1, tone: "cream" as const, scale: 0.8 },
  ].map((butterfly) => ({
    ...butterfly,
    point: project(butterfly.x, butterfly.z, yaw, pitch, butterfly.height),
  }));

  const corners = [
    project(-6, -6, yaw, pitch),
    project(6, -6, yaw, pitch),
    project(6, 6, yaw, pitch),
    project(-6, 6, yaw, pitch),
  ];
  const slabDepth = 0.55 * Math.cos(pitch) * TILE;
  const bottoms = corners.map((corner) => ({
    x: corner.x,
    y: corner.y + slabDepth,
  }));

  return (
    <div className="garden-sim">
      <div
        ref={canvasRef}
        className={`garden-sim-canvas${dragging ? " is-dragging" : ""}`}
        role="group"
        aria-label={labels.label}
        aria-describedby={`${hintId} ${hintId}-keys`}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={onKeyDown}
      >
        <svg
          className="garden-sim-svg"
          viewBox="0 0 640 560"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <radialGradient id="garden-sim-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6f9a54" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#6f9a54" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="garden-sim-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#08120b" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#08120b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="garden-sim-slab" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b5a3d" />
              <stop offset="100%" stopColor="#223a2a" />
            </linearGradient>
          </defs>

          <g
            transform={`translate(${CX} ${CY}) scale(${zoom}) translate(${-CX} ${-CY})`}
          >
            <ellipse
              cx={CX}
              cy={CY + 30}
              rx="300"
              ry="210"
              fill="url(#garden-sim-glow)"
            />
            <ellipse
              cx={CX}
              cy={CY + 150}
              rx="250"
              ry="64"
              fill="url(#garden-sim-shadow)"
            />

            {corners.map((corner, index) => {
              const next = corners[(index + 1) % 4];
              const bottom = bottoms[index];
              const bottomNext = bottoms[(index + 1) % 4];
              return (
                <polygon
                  key={`side-${index}`}
                  points={`${corner.x},${corner.y} ${next.x},${next.y} ${bottomNext.x},${bottomNext.y} ${bottom.x},${bottom.y}`}
                  fill="url(#garden-sim-slab)"
                />
              );
            })}

            {MAP.map((row, j) =>
              row
                .split("")
                .map((_, i) => (
                  <GroundTile
                    key={`tile-${i}-${j}`}
                    i={i}
                    j={j}
                    yaw={yaw}
                    pitch={pitch}
                  />
                )),
            )}

            {Array.from({ length: 13 }, (_, index) => {
              const x = index - 6;
              const a = project(x, -6, yaw, pitch);
              const b = project(x, 6, yaw, pitch);
              return (
                <line
                  key={`grid-x-${index}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="rgba(20,40,24,0.18)"
                  strokeWidth="1"
                />
              );
            })}
            {Array.from({ length: 13 }, (_, index) => {
              const z = index - 6;
              const a = project(-6, z, yaw, pitch);
              const b = project(6, z, yaw, pitch);
              return (
                <line
                  key={`grid-z-${index}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="rgba(20,40,24,0.18)"
                  strokeWidth="1"
                />
              );
            })}

            <polygon
              points={toPoints(corners)}
              fill="none"
              stroke="rgba(251,247,236,0.22)"
              strokeWidth="1.5"
            />

            {objects.map((object) => (
              <g
                key={`${object.kind}-${object.x}-${object.z}`}
                transform={`translate(${object.point.x.toFixed(
                  2,
                )} ${object.point.y.toFixed(2)}) scale(${object.scale ?? 1})`}
              >
                <ObjectView kind={object.kind} flower={object.flower} />
              </g>
            ))}

            {butterflies.map((butterfly, index) => (
              <g
                key={`butterfly-${index}`}
                transform={`translate(${butterfly.point.x.toFixed(
                  2,
                )} ${butterfly.point.y.toFixed(2)}) scale(${butterfly.scale})`}
              >
                <g className="garden-butterfly-float">
                  <Butterfly tone={butterfly.tone} />
                </g>
              </g>
            ))}
          </g>
        </svg>
      </div>

      <div className="garden-sim-top">
        <span className="garden-sim-badge">
          <Sprout size={13} aria-hidden="true" />
          {labels.badge}
        </span>
        <div
          className="garden-sim-tools"
          role="group"
          aria-label={labels.controls}
        >
          <button
            type="button"
            className="garden-tool"
            onClick={() => changeZoom(1 / 1.18)}
            aria-label={labels.zoomOut}
            title={labels.zoomOut}
          >
            <Minus size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="garden-tool"
            onClick={() => changeZoom(1.18)}
            aria-label={labels.zoomIn}
            title={labels.zoomIn}
          >
            <Plus size={16} aria-hidden="true" />
          </button>
          <span className="garden-tool-divider" aria-hidden="true" />
          <button
            type="button"
            className="garden-tool"
            onClick={resetView}
            aria-label={labels.reset}
            title={labels.reset}
          >
            <RotateCcw size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="garden-sim-hint" id={hintId}>
        <Move size={13} aria-hidden="true" />
        <span className="garden-hint-wheel">{labels.hint}</span>
        <span className="garden-hint-touch">{labels.hintTouch}</span>
      </p>
      <p className="sr-only" id={`${hintId}-keys`}>
        {labels.keyboard}
      </p>
    </div>
  );
}
