"use client"

import Image from "next/image"
import { Bell } from "lucide-react"

export function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-card border-b border-border">
      <Image
        src="/tripflow-logo.png"
        alt="TripFlow"
        width={140}
        height={40}
        className="h-9 w-auto"
        priority
      />
      <button className="relative p-2" aria-label="Notificaciones">
        <Bell className="h-5 w-5 text-tf-navy" />
      </button>
    </header>
  )
}
