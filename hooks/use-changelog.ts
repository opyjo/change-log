"use client"

import { useState, useEffect } from "react"
import type { ChangelogEntry } from "@/types/changelog"
import { getChangelogs, createChangelog, updateChangelog, deleteChangelog } from "@/lib/firebase/firestore"
import { useAuth } from "./use-auth"
import { useToast } from "./use-toast"

export function useChangelog() {
  const [entries, setEntries] = useState<ChangelogEntry[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    if (user) {
      loadChangelogs()
    }
  }, [user])

  const loadChangelogs = async () => {
    if (!user) return
    setLoading(true)
    const { changelogs, error } = await getChangelogs(user.uid)
    if (error) {
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
      })
    } else {
      setEntries(changelogs)
    }
    setLoading(false)
  }

  const create = async (data: Omit<ChangelogEntry, "id" | "createdAt" | "updatedAt">) => {
    if (!user) return { success: false }
    const { id, error } = await createChangelog(user.uid, data)
    if (error) {
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
      })
      return { success: false }
    }
    await loadChangelogs()
    toast({
      title: "Entry created",
      description: "Your changelog entry has been created successfully.",
    })
    return { success: true }
  }

  const update = async (id: string, data: Partial<ChangelogEntry>) => {
    const { error } = await updateChangelog(id, data)
    if (error) {
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
      })
      return { success: false }
    }
    await loadChangelogs()
    toast({
      title: "Entry updated",
      description: "Your changelog entry has been updated successfully.",
    })
    return { success: true }
  }

  const remove = async (id: string) => {
    const { error } = await deleteChangelog(id)
    if (error) {
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
      })
      return { success: false }
    }
    await loadChangelogs()
    toast({
      title: "Entry deleted",
      description: "The changelog entry has been deleted.",
    })
    return { success: true }
  }

  return { entries, loading, create, update, remove, refresh: loadChangelogs }
}
