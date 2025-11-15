import { createSystem, defaultConfig } from "@chakra-ui/react"

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: "#e6f2ff" },
          100: { value: "#baddff" },
          200: { value: "#8dc8ff" },
          300: { value: "#5eb3ff" },
          400: { value: "#3da3ff" },
          500: { value: "#1a94ff" },
          600: { value: "#0080ff" },
          700: { value: "#0066cc" },
          800: { value: "#004d99" },
          900: { value: "#003366" },
        },
      },
    },
  },
})