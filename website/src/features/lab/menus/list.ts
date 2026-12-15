import type { ComponentType } from "react";

import * as D from "./designs";

import "./designs.css";

export interface Design {
  id: string;
  name: string;
  Menu: ComponentType;
}

export const DESIGNS: Design[] = [
  { id: "portrait", name: "Portrait", Menu: D.Portrait },
  { id: "arch", name: "Arch", Menu: D.Arch },
  { id: "veil", name: "Veil", Menu: D.Veil },
  { id: "cover", name: "Cover", Menu: D.Cover },
  { id: "frame", name: "Frame", Menu: D.Frame },
  { id: "wide", name: "Wide", Menu: D.Wide },
  { id: "glow", name: "Glow", Menu: D.Glow },
];
