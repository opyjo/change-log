"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { PageHeader } from "@/components/dashboard/page-header"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { WidgetPreview } from "@/components/widget/widget-preview"
import type { WidgetSettings, WidgetPosition } from "@/types/widget-settings"
import { useState, useEffect } from "react"
import { Loader2 } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { useWidgetSettings } from "@/hooks/use-widget-settings"

const presetColors = [
  { name: "Blue", value: "#3b82f6" },
  { name: "Purple", value: "#a855f7" },
  { name: "Green", value: "#10b981" },
  { name: "Orange", value: "#f97316" },
  { name: "Pink", value: "#ec4899" },
  { name: "Red", value: "#ef4444" },
]

export default function WidgetSettingsPage() {
  const { user, loading: authLoading, requireAuth } = useAuth()
  const { settings: savedSettings, loading: settingsLoading, save } = useWidgetSettings()
  const [settings, setSettings] = useState<WidgetSettings>({
    position: "bottom-right",
    primaryColor: "#3b82f6",
    title: "What's New",
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    requireAuth()
  }, [user, authLoading])

  useEffect(() => {
    if (savedSettings) {
      setSettings(savedSettings)
    }
  }, [savedSettings])

  if (authLoading || settingsLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </DashboardLayout>
    )
  }

  const handleSave = async () => {
    setSaving(true)
    await save(settings)
    setSaving(false)
  }

  return (
    <DashboardLayout>
      <PageHeader title="Widget Settings" description="Customize your changelog widget appearance" />

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Settings form */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize how your widget looks and behaves</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Widget Title</Label>
                <Input
                  id="title"
                  value={settings.title}
                  onChange={(e) => setSettings({ ...settings, title: e.target.value })}
                  placeholder="What's New"
                />
                <p className="text-xs text-muted-foreground">This appears at the top of your widget</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Select
                  value={settings.position}
                  onValueChange={(value) => setSettings({ ...settings, position: value as WidgetPosition })}
                >
                  <SelectTrigger id="position">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bottom-right">Bottom Right</SelectItem>
                    <SelectItem value="bottom-left">Bottom Left</SelectItem>
                    <SelectItem value="top-right">Top Right</SelectItem>
                    <SelectItem value="top-left">Top Left</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">Where the widget appears on your website</p>
              </div>

              <div className="space-y-2">
                <Label>Primary Color</Label>
                <div className="grid grid-cols-6 gap-2">
                  {presetColors.map((color) => (
                    <button
                      key={color.value}
                      className="w-full aspect-square rounded-md border-2 transition-all hover:scale-110"
                      style={{
                        backgroundColor: color.value,
                        borderColor: settings.primaryColor === color.value ? "white" : "transparent",
                      }}
                      onClick={() => setSettings({ ...settings, primaryColor: color.value })}
                      title={color.name}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <Input
                    type="color"
                    value={settings.primaryColor}
                    onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                    className="w-20 h-10 cursor-pointer"
                  />
                  <Input
                    type="text"
                    value={settings.primaryColor}
                    onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                    placeholder="#3b82f6"
                    className="flex-1"
                  />
                </div>
                <p className="text-xs text-muted-foreground">Choose a color that matches your brand</p>
              </div>
            </CardContent>
          </Card>

          <Button onClick={handleSave} disabled={saving} className="w-full">
            {saving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Settings"
            )}
          </Button>
        </div>

        {/* Live preview */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Live Preview</h3>
            <p className="text-sm text-muted-foreground">See how your widget will look on your website</p>
          </div>
          <WidgetPreview settings={settings} />
        </div>
      </div>
    </DashboardLayout>
  )
}
