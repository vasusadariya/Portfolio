import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Theme {
  type: string;
  color: string;
}

// Dark is listed first so it is the default for first-time visitors.
// The blue theme is deep enough for the white text drawn on top of it.
const AvailableThemes: Theme[] = [{
  type: 'dark',
  color: '#111'
}, {
  type: 'light',
  color: '#0b5a86'
}];

interface ThemeStore {
  themes: Theme[];
  theme: Theme;
  nextTheme: () => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      themes: [...AvailableThemes],
      theme: AvailableThemes[0],
      nextTheme: () => {
        const themes = get().themes;
        const activeThemeIndex = themes.findIndex(theme => theme.type === get().theme.type);
        const nextThemeIndex = (activeThemeIndex + 1) % themes.length;
        set(() => ({ theme: themes[nextThemeIndex] }));
      },
    }),
    {
      name: "theme-storage",
      version: 1,
      // Older saved themes used a lighter blue; map them to the current values.
      migrate: (persisted) => {
        const saved = (persisted as { theme?: Theme })?.theme;
        const theme = AvailableThemes.find((t) => t.type === saved?.type) ?? AvailableThemes[0];
        return { theme } as ThemeStore;
      },
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);