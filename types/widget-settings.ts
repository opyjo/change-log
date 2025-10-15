export type WidgetPosition = "bottom-right" | "bottom-left" | "top-right" | "top-left"

export interface WidgetSettings {
  position: WidgetPosition
  primaryColor: string
  title: string
}
