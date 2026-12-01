import type { DefinedTheme } from '@astryxdesign/core/theme'
import { gothicTheme } from '@astryxdesign/theme-gothic/built'

export const themeCatalog = {
  gothic: gothicTheme,
} satisfies Record<string, DefinedTheme>

export type ThemeName = keyof typeof themeCatalog

export function formatThemeName(name: string) {
  return name[0].toUpperCase() + name.slice(1)
}
