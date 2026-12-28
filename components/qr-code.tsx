"use client"

import { useEffect, useState } from "react"
import QRCode from "qrcode"

// Renders a QR code for any value (e.g. a project deep link) so people can
// share an innovation in person — scanned straight into the Pi Browser.
export function QrCode({ value, size = 176 }: { value: string; size?: number }) {
  const [src, setSrc] = useState("")

  useEffect(() => {
    let active = true
    QRCode.toDataURL(value, { width: size, margin: 1, color: { dark: "#0A0A0A", light: "#ffffff" } })
      .then((url) => { if (active) setSrc(url) })
      .catch(() => { if (active) setSrc("") })
    return () => { active = false }
  }, [value, size])

  if (!src) {
    return <div style={{ width: size, height: size }} className="bg-muted animate-pulse rounded-lg" />
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} width={size} height={size} alt="QR code" className="rounded-lg bg-white p-1" />
}
