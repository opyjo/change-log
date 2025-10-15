"use client"

import type { WidgetSettings } from "@/types/widget-settings"
import { Bell, X } from "lucide-react"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"

interface WidgetPreviewProps {
  settings: WidgetSettings
}

const positionClasses = {
  "bottom-right": "bottom-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "top-right": "top-4 right-4",
  "top-left": "top-4 left-4",
}

export function WidgetPreview({ settings }: WidgetPreviewProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative w-full h-[600px] bg-secondary/20 rounded-lg border border-border overflow-hidden">
      {/* Preview label */}
      <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-md border border-border">
        <p className="text-xs font-medium text-muted-foreground">Live Preview</p>
      </div>

      {/* Mock website content */}
      <div className="p-8 space-y-4">
        <div className="h-8 w-48 bg-muted rounded animate-pulse" />
        <div className="space-y-2">
          <div className="h-4 w-full bg-muted rounded animate-pulse" />
          <div className="h-4 w-3/4 bg-muted rounded animate-pulse" />
          <div className="h-4 w-5/6 bg-muted rounded animate-pulse" />
        </div>
      </div>

      {/* Widget button */}
      <button
        className={`absolute ${positionClasses[settings.position]} z-10 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110`}
        style={{ backgroundColor: settings.primaryColor }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bell className="w-6 h-6 text-white" />
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full flex items-center justify-center text-xs text-white font-bold">
          3
        </span>
      </button>

      {/* Widget panel */}
      {isOpen && (
        <div
          className={`absolute ${positionClasses[settings.position]} z-20 w-96 max-w-[calc(100%-2rem)] bg-card border border-border rounded-lg shadow-2xl overflow-hidden`}
          style={{
            bottom: settings.position.includes("bottom") ? "5rem" : undefined,
            top: settings.position.includes("top") ? "5rem" : undefined,
          }}
        >
          {/* Header */}
          <div
            className="p-4 border-b border-border flex items-center justify-between"
            style={{ backgroundColor: settings.primaryColor }}
          >
            <h3 className="font-semibold text-white">{settings.title}</h3>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
            <div className="space-y-3">
              <div className="p-3 bg-secondary/50 rounded-lg">
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="bg-accent/20 text-accent border-accent/30 shrink-0">
                    Feature
                  </Badge>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm mb-1">New Dashboard Analytics</h4>
                    <p className="text-xs text-muted-foreground">Track your changelog views and engagement.</p>
                    <p className="text-xs text-muted-foreground mt-2">2 days ago</p>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-secondary/50 rounded-lg">
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="bg-chart-2/20 text-chart-2 border-chart-2/30 shrink-0">
                    Improvement
                  </Badge>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm mb-1">Performance Improvements</h4>
                    <p className="text-xs text-muted-foreground">Widget loading time reduced by 40%.</p>
                    <p className="text-xs text-muted-foreground mt-2">5 days ago</p>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-secondary/50 rounded-lg">
                <div className="flex items-start gap-3">
                  <Badge variant="outline" className="bg-chart-3/20 text-chart-3 border-chart-3/30 shrink-0">
                    Bug Fix
                  </Badge>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm mb-1">Fixed Mobile Rendering</h4>
                    <p className="text-xs text-muted-foreground">Resolved display issues on mobile devices.</p>
                    <p className="text-xs text-muted-foreground mt-2">1 week ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
