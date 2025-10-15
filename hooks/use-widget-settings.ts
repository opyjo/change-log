"use client"

import { useState, useEffect } from "react"
import type { WidgetSettings } from "@/types/widget-settings"
import { getWidgetSettings, saveWidgetSettings } from "@/lib/firebase/firestore"
import { useAuth } from "./use-auth"
import { useToast } from "./use-toast"

const defaultSettings: WidgetSettings = {
  position: "bottom-right",
  primaryColor: "#3b82f6",
  title: "What's New",
}

export function useWidgetSettings() {
  const [settings, setSettings] = useState<WidgetSettings>(defaultSettings)
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    if (user) {
      loadSettings()
    }
  }, [user])

  const loadSettings = async () => {
    if (!user) return
    setLoading(true)
    const { settings: loadedSettings, error } = await getWidgetSettings(user.uid)
    if (error) {
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
      })
    } else if (loadedSettings) {
      setSettings(loadedSettings)
    }
    setLoading(false)
  }

  const save = async (newSettings: WidgetSettings) => {
    if (!user) return { success: false }
    const { error } = await saveWidgetSettings(user.uid, newSettings)
    if (error) {
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
      })
      return { success: false }
    }
    setSettings(newSettings)
    toast({
      title: "Settings saved",
      description: "Your widget settings have been updated successfully.",
    })
    return { success: true }
  }

  return { settings, loading, save, refresh: loadSettings }
}
