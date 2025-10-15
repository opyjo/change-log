"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { PageHeader } from "@/components/dashboard/page-header"
import { Button } from "@/components/ui/button"
import { ChangelogTable } from "@/components/changelog/changelog-table"
import { ChangelogModal } from "@/components/changelog/changelog-modal"
import { DeleteDialog } from "@/components/changelog/delete-dialog"
import type { ChangelogEntry } from "@/types/changelog"
import { Plus } from "lucide-react"
import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import { useChangelog } from "@/hooks/use-changelog"

export default function DashboardPage() {
  const { user, loading: authLoading, requireAuth } = useAuth()
  const { entries, loading: changelogLoading, create, update, remove } = useChangelog()
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedEntry, setSelectedEntry] = useState<ChangelogEntry | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    requireAuth()
  }, [user, authLoading])

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </DashboardLayout>
    )
  }

  const handleCreate = () => {
    setSelectedEntry(null)
    setModalOpen(true)
  }

  const handleEdit = (entry: ChangelogEntry) => {
    setSelectedEntry(entry)
    setModalOpen(true)
  }

  const handleSave = async (data: Partial<ChangelogEntry>) => {
    setSaving(true)
    if (selectedEntry) {
      await update(selectedEntry.id, data)
    } else {
      await create(data as Omit<ChangelogEntry, "id" | "createdAt" | "updatedAt">)
    }
    setSaving(false)
    setModalOpen(false)
  }

  const handleDelete = (id: string) => {
    setDeleteId(id)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = async () => {
    if (!deleteId) return
    setSaving(true)
    await remove(deleteId)
    setSaving(false)
    setDeleteDialogOpen(false)
    setDeleteId(null)
  }

  const handleTogglePublish = async (id: string, published: boolean) => {
    await update(id, { published })
  }

  return (
    <DashboardLayout>
      <PageHeader
        title="Changelog Management"
        description="Create and manage your product updates"
        action={
          <Button onClick={handleCreate}>
            <Plus className="w-4 h-4 mr-2" />
            New Entry
          </Button>
        }
      />
      <ChangelogTable
        entries={entries}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onTogglePublish={handleTogglePublish}
      />
      <ChangelogModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        entry={selectedEntry}
        loading={saving}
      />
      <DeleteDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={confirmDelete}
        loading={saving}
      />
    </DashboardLayout>
  )
}
