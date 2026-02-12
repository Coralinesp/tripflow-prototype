"use client"

import {
  Bed, UtensilsCrossed, Car, Ticket, Wrench, HelpCircle,
  PartyPopper, ShoppingBag, Heart, Coffee, Gift, Briefcase,
  GraduationCap, Fuel, Wifi, Camera, Music, Dumbbell, Pill
} from "lucide-react"

const iconMap: Record<string, typeof Bed> = {
  bed: Bed,
  utensils: UtensilsCrossed,
  car: Car,
  ticket: Ticket,
  tool: Wrench,
  party: PartyPopper,
  shopping: ShoppingBag,
  heart: Heart,
  coffee: Coffee,
  gift: Gift,
  briefcase: Briefcase,
  graduation: GraduationCap,
  fuel: Fuel,
  wifi: Wifi,
  camera: Camera,
  music: Music,
  dumbbell: Dumbbell,
  pill: Pill,
}

function hexToHslBg(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255
  return `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, 0.12)`
}

interface CategoryIconProps {
  icon: string
  color: string
  size?: "sm" | "md"
}

export function CategoryIcon({ icon, color, size = "md" }: CategoryIconProps) {
  const Icon = iconMap[icon] || HelpCircle
  const sizeClasses = size === "sm" ? "w-8 h-8" : "w-10 h-10"
  const iconSize = size === "sm" ? 16 : 20

  return (
    <div
      className={`${sizeClasses} rounded-xl flex items-center justify-center shrink-0`}
      style={{ backgroundColor: hexToHslBg(color) }}
    >
      <Icon style={{ color }} size={iconSize} />
    </div>
  )
}
