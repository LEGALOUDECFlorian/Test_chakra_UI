// Configuration des couleurs de l'application
// Utilisez ces constantes au lieu de valeurs codées en dur

// Couleurs par catégorie d'événement
export const CATEGORY_COLORS = {
  "Musique": "#EFB5C5",      // Rose doux
  "Gastronomie": "#E8C468",  // Jaune doré
  "Sport": "#88BBB8",        // Turquoise
  "Loisirs": "#8CA989",      // Vert sauge
  "Culture": "#A28E92",      // Mauve
  "Nature": "#C8DDB5",       // Vert menthe
} as const

// Couleurs principales de la marque
export const BRAND_COLORS = {
  primary: "#1BA1D8",    // Bleu océan
  secondary: "#EFB5C5",  // Rose doux
  accent: "#E8C468",     // Jaune doré
  white: "#FFFFFF",
  black: "#000000",
} as const

// Nuances de couleurs (si besoin de variantes)
export const COLOR_SHADES = {
  brand: {
    50: "#e3f2fd",
    100: "#b3e0f7",
    200: "#81cef2",
    300: "#4ebced",
    400: "#28aee9",
    500: "#1BA1D8",  // Principal
    600: "#1890c4",
    700: "#157dad",
    800: "#126a96",
    900: "#0d4c6f",
  },
  secondary: {
    50: "#fef5f7",
    100: "#fde7ec",
    200: "#fbd8e1",
    300: "#f9c9d6",
    400: "#f7bacb",
    500: "#EFB5C5",  // Principal
    600: "#ea9eb4",
    700: "#e487a3",
    800: "#de7092",
    900: "#d34770",
  },
  accent: {
    50: "#fff9e6",
    100: "#ffefc2",
    200: "#ffe599",
    300: "#ffdb70",
    400: "#ffd147",
    500: "#E8C468",  // Principal
    600: "#ddb44f",
    700: "#d2a436",
    800: "#c7941d",
    900: "#a47a04",
  },
  mint: {
    50: "#f0f9f4",
    100: "#d9f0e3",
    200: "#b3e1c7",
    300: "#8dd2ab",
    400: "#67c38f",
    500: "#C8DDB5",  // Principal
    600: "#a8c995",
    700: "#88b575",
    800: "#68a155",
    900: "#487d35",
  },
  sage: {
    50: "#f3f6f3",
    100: "#e3e9e3",
    200: "#c7d7c7",
    300: "#abc5ab",
    400: "#8fb38f",
    500: "#8CA989",  // Principal
    600: "#729572",
    700: "#58815b",
    800: "#3e6d44",
    900: "#24592d",
  },
  turquoise: {
    50: "#f0f7f8",
    100: "#d9eaed",
    200: "#b3d5db",
    300: "#8dc0c9",
    400: "#67abb7",
    500: "#88BBB8",  // Principal
    600: "#6da5a2",
    700: "#528f8c",
    800: "#377976",
    900: "#1c6360",
  },
  mauve: {
    50: "#f7f4f5",
    100: "#ebe3e6",
    200: "#d7c7cd",
    300: "#c3abb4",
    400: "#af8f9b",
    500: "#A28E92",  // Principal
    600: "#8d7478",
    700: "#785a5e",
    800: "#634044",
    900: "#4e262a",
  },
  taupe: {
    50: "#f8f6f4",
    100: "#ede9e5",
    200: "#dbd3cb",
    300: "#c9bdb1",
    400: "#b7a797",
    500: "#B09D8E",  // Principal
    600: "#9a8374",
    700: "#84695a",
    800: "#6e4f40",
    900: "#583526",
  },
} as const

// Couleurs de fond
export const BACKGROUND_COLORS = {
  primary: "#FEFAF8",   // Fond crème très doux
  secondary: "#FFF5F0", // Fond pêche très pâle
} as const

// Couleurs sémantiques (états, alertes, etc.)
export const SEMANTIC_COLORS = {
  success: "#48BB78",
  error: "#F56565",
  warning: "#ED8936",
  info: "#4299E1",
} as const

// Helper pour obtenir une couleur plus claire ou plus foncée
export const lighten = (color: string, amount: number = 20): string => {
  // Cette fonction peut être améliorée avec une lib comme polished
  // Pour l'instant, retourne la couleur d'origine
  return color
}

export const darken = (color: string, amount: number = 20): string => {
  // Cette fonction peut être améliorée avec une lib comme polished
  // Pour l'instant, retourne la couleur d'origine
  return color
}

// Helper pour obtenir la couleur d'une catégorie
export const getCategoryColor = (category: string): string => {
  return CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS] || BRAND_COLORS.primary
}

// Types TypeScript pour autocomplétion
export type CategoryName = keyof typeof CATEGORY_COLORS
export type BrandColorName = keyof typeof BRAND_COLORS
export type ColorShadeName = keyof typeof COLOR_SHADES
export type ShadeLevel = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900

// ----------------------------------------------------------------------------------------------------------- //

// import { createSystem, defaultConfig } from "@chakra-ui/react"

// export const system = createSystem(defaultConfig, {
//   theme: {
//     tokens: {
//       colors: {
//         brand: {
//           50: { value: "#e3f2fd" },
//           100: { value: "#b3e0f7" },
//           200: { value: "#81cef2" },
//           300: { value: "#4ebced" },
//           400: { value: "#28aee9" },
//           500: { value: "#1BA1D8" },
//           600: { value: "#1890c4" },
//           700: { value: "#157dad" },
//           800: { value: "#126a96" },
//           900: { value: "#0d4c6f" },
//         },

//         secondary: {
//           50: { value: "#fef5f7" },
//           100: { value: "#fde7ec" },
//           200: { value: "#fbd8e1" },
//           300: { value: "#f9c9d6" },
//           400: { value: "#f7bacb" },
//           500: { value: "#EFB5C5" },
//           600: { value: "#ea9eb4" },
//           700: { value: "#e487a3" },
//           800: { value: "#de7092" },
//           900: { value: "#d34770" },
//         },

//         accent: {
//           50: { value: "#fff9e6" },
//           100: { value: "#ffefc2" },
//           200: { value: "#ffe599" },
//           300: { value: "#ffdb70" },
//           400: { value: "#ffd147" },
//           500: { value: "#E8C468" },
//           600: { value: "#ddb44f" },
//           700: { value: "#d2a436" },
//           800: { value: "#c7941d" },
//           900: { value: "#a47a04" },
//         },

//         mint: {
//           50: { value: "#f0f9f4" },
//           100: { value: "#d9f0e3" },
//           200: { value: "#b3e1c7" },
//           300: { value: "#8dd2ab" },
//           400: { value: "#67c38f" },
//           500: { value: "#C8DDB5" },
//           600: { value: "#a8c995" },
//           700: { value: "#88b575" },
//           800: { value: "#68a155" },
//           900: { value: "#487d35" },
//         },

//         sage: {
//           50: { value: "#f3f6f3" },
//           100: { value: "#e3e9e3" },
//           200: { value: "#c7d7c7" },
//           300: { value: "#abc5ab" },
//           400: { value: "#8fb38f" },
//           500: { value: "#8CA989" },
//           600: { value: "#729572" },
//           700: { value: "#58815b" },
//           800: { value: "#3e6d44" },
//           900: { value: "#24592d" },
//         },

//         turquoise: {
//           50: { value: "#f0f7f8" },
//           100: { value: "#d9eaed" },
//           200: { value: "#b3d5db" },
//           300: { value: "#8dc0c9" },
//           400: { value: "#67abb7" },
//           500: { value: "#88BBB8" },
//           600: { value: "#6da5a2" },
//           700: { value: "#528f8c" },
//           800: { value: "#377976" },
//           900: { value: "#1c6360" },
//         },

//         mauve: {
//           50: { value: "#f7f4f5" },
//           100: { value: "#ebe3e6" },
//           200: { value: "#d7c7cd" },
//           300: { value: "#c3abb4" },
//           400: { value: "#af8f9b" },
//           500: { value: "#A28E92" },
//           600: { value: "#8d7478" },
//           700: { value: "#785a5e" },
//           800: { value: "#634044" },
//           900: { value: "#4e262a" },
//         },

//         taupe: {
//           50: { value: "#f8f6f4" },
//           100: { value: "#ede9e5" },
//           200: { value: "#dbd3cb" },
//           300: { value: "#c9bdb1" },
//           400: { value: "#b7a797" },
//           500: { value: "#B09D8E" },
//           600: { value: "#9a8374" },
//           700: { value: "#84695a" },
//           800: { value: "#6e4f40" },
//           900: { value: "#583526" },
//         },

//         background: {
//           primary: { value: "#FEFAF8" },
//           secondary: { value: "#FFF5F0" },
//         }
//       },
//     },
//   },
// })
