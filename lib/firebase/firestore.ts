import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  getDoc,
  query,
  where,
  orderBy,
} from "firebase/firestore"
import { db } from "./config"
import type { ChangelogEntry } from "@/types/changelog"
import type { WidgetSettings } from "@/types/widget-settings"

// Changelog operations
export async function createChangelog(userId: string, data: Omit<ChangelogEntry, "id" | "createdAt" | "updatedAt">) {
  try {
    const docRef = await addDoc(collection(db, "changelogs"), {
      ...data,
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })
    return { id: docRef.id, error: null }
  } catch (error: any) {
    return { id: null, error: error.message }
  }
}

export async function updateChangelog(id: string, data: Partial<ChangelogEntry>) {
  try {
    await updateDoc(doc(db, "changelogs", id), {
      ...data,
      updatedAt: new Date().toISOString(),
    })
    return { error: null }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function deleteChangelog(id: string) {
  try {
    await deleteDoc(doc(db, "changelogs", id))
    return { error: null }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function getChangelogs(userId: string): Promise<{ changelogs: ChangelogEntry[]; error: string | null }> {
  try {
    const q = query(collection(db, "changelogs"), where("userId", "==", userId), orderBy("createdAt", "desc"))
    const querySnapshot = await getDocs(q)
    const changelogs: ChangelogEntry[] = []
    querySnapshot.forEach((doc) => {
      changelogs.push({ id: doc.id, ...doc.data() } as ChangelogEntry)
    })
    return { changelogs, error: null }
  } catch (error: any) {
    return { changelogs: [], error: error.message }
  }
}

// Widget settings operations
export async function saveWidgetSettings(userId: string, settings: WidgetSettings) {
  try {
    await setDoc(doc(db, "widgetSettings", userId), {
      ...settings,
      updatedAt: new Date().toISOString(),
    })
    return { error: null }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function getWidgetSettings(
  userId: string,
): Promise<{ settings: WidgetSettings | null; error: string | null }> {
  try {
    const docSnap = await getDoc(doc(db, "widgetSettings", userId))
    if (docSnap.exists()) {
      return { settings: docSnap.data() as WidgetSettings, error: null }
    }
    return { settings: null, error: null }
  } catch (error: any) {
    return { settings: null, error: error.message }
  }
}

// Import setDoc for widget settings
import { setDoc } from "firebase/firestore"
