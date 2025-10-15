export type ChangelogType = "feature" | "improvement" | "bugfix" | "security"

export interface ChangelogEntry {
  id: string
  title: string
  description: string
  type: ChangelogType
  published: boolean
  createdAt: string
  updatedAt: string
}
