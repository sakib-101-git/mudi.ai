import { createContext, useContext } from 'react'

/**
 * Where sheets and toasts render. Inside the app this is the phone screen (so overlays stay inside
 * the DeviceFrame on desktop); elsewhere it falls back to document.body with fixed positioning.
 */
export const OverlayHost = createContext<HTMLElement | null>(null)

export function useOverlayHost() {
  return useContext(OverlayHost)
}
