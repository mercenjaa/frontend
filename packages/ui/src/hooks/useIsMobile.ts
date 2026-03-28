// src/hooks/use-is-mobile.ts
import { useState, useEffect } from "react"

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Define the media query for mobile screens (adjust as needed)
    const mediaQuery = window.matchMedia("(max-width: 768px)")

    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches)
    }

    // Set initial state
    setIsMobile(mediaQuery.matches)

    // Listen for changes
    mediaQuery.addEventListener("change", handleMediaQueryChange)

    // Clean up
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange)
    }
  }, []) // Empty dependency array ensures it runs once on mount

  return isMobile
}
