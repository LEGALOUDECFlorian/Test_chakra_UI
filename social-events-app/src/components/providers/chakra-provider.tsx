"use client"

import { ChakraProvider } from "@chakra-ui/react"
import { system } from "@chakra-ui/react/preset"

export function Provider({ children }: { children: React.ReactNode }) {
  return <ChakraProvider value={system}>{children}</ChakraProvider>
}