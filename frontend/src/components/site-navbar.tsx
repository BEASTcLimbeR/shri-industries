"use client"

import { Home, Info, Package, Phone } from "lucide-react"
import { usePathname } from "next/navigation"
import * as React from "react"
import { LiquidNavbar, type LiquidNavItem } from "@/components/ui/liquid-glass-navbar"

const iconProps = { size: 18, strokeWidth: 1.8 }

const NAV_ITEMS: LiquidNavItem[] = [
  { label: "Home", href: "/", icon: <Home {...iconProps} /> },
  { label: "Products and Services", href: "/products", icon: <Package {...iconProps} /> },
  { label: "About us", href: "/about", icon: <Info {...iconProps} /> },
  { label: "Contact us", href: "/contact", icon: <Phone {...iconProps} /> },
]

function getActiveIndex(pathname: string) {
  if (pathname === "/") return 0

  return NAV_ITEMS.findIndex(
    (item) => item.href !== "/" && (pathname === item.href || pathname.startsWith(`${item.href}/`)),
  )
}

export function SiteNavbar() {
  const pathname = usePathname()
  const active = getActiveIndex(pathname)
  const [tone, setTone] = React.useState<"light" | "dark">("light")

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const updateTone = () => setTone(media.matches ? "dark" : "light")

    updateTone()
    media.addEventListener("change", updateTone)
    return () => media.removeEventListener("change", updateTone)
  }, [])

  return (
    <div className="sticky top-3 z-50 flex justify-center px-4 pt-3">
      <LiquidNavbar items={NAV_ITEMS} active={active} tone={tone} />
    </div>
  )
}
