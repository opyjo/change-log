"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { ChangelogEntry } from "@/types/changelog"
import { Edit, Trash2, Eye, EyeOff } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface ChangelogTableProps {
  entries: ChangelogEntry[]
  onEdit: (entry: ChangelogEntry) => void
  onDelete: (id: string) => void
  onTogglePublish: (id: string, published: boolean) => void
}

const typeColors = {
  feature: "bg-accent/20 text-accent border-accent/30",
  improvement: "bg-chart-2/20 text-chart-2 border-chart-2/30",
  bugfix: "bg-chart-3/20 text-chart-3 border-chart-3/30",
  security: "bg-destructive/20 text-destructive border-destructive/30",
}

export function ChangelogTable({ entries, onEdit, onDelete, onTogglePublish }: ChangelogTableProps) {
  if (entries.length === 0) {
    return (
      <div className="border border-border rounded-lg p-12 text-center">
        <p className="text-muted-foreground">No changelog entries yet. Create your first one!</p>
      </div>
    )
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead>Title</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {entries.map((entry) => (
            <TableRow key={entry.id}>
              <TableCell>
                <div>
                  <p className="font-medium">{entry.title}</p>
                  <p className="text-sm text-muted-foreground line-clamp-1">{entry.description}</p>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={typeColors[entry.type]}>
                  {entry.type}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  {entry.published ? (
                    <>
                      <Eye className="w-4 h-4 text-accent" />
                      <span className="text-sm text-accent">Published</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Draft</span>
                    </>
                  )}
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {formatDistanceToNow(new Date(entry.updatedAt), { addSuffix: true })}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onTogglePublish(entry.id, !entry.published)}
                    title={entry.published ? "Unpublish" : "Publish"}
                  >
                    {entry.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => onEdit(entry)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => onDelete(entry.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
