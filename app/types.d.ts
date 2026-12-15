import type React from "react"

// <model-viewer>（Google の 3D 表示の部品）の型。React 19 の JSX は React.JSX にあるので、"react" を拡張して宣言する。
type ModelViewerAttributes = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
  src: string
  alt: string
  "auto-rotate"?: boolean
  "camera-controls"?: boolean
  "shadow-intensity"?: string
  "camera-orbit"?: string
  "min-camera-orbit"?: string
  "max-camera-orbit"?: string
  "rotation-per-second"?: string
  "disable-pan"?: boolean
  "disable-zoom"?: boolean
  "disable-tap"?: boolean
  "disable-rotate"?: boolean
  reveal?: string
  loading?: string
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerAttributes
    }
  }
}
