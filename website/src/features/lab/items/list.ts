import type { ComponentType } from "react";

import * as D from "./designs";

import "./designs.css";

export interface Design {
  id: string;
  name: string;
  Items: ComponentType;
}

export const DESIGNS: Design[] = [
  { id: "wave", name: "Wave", Items: D.Wave },
  { id: "torch", name: "Torch", Items: D.Torch },
  { id: "roll", name: "Roll", Items: D.Roll },
  { id: "arc", name: "Arc", Items: D.Arc },
  { id: "finder", name: "Viewfinder", Items: D.Viewfinder },
  { id: "counter", name: "Counter", Items: D.Counter },
];
