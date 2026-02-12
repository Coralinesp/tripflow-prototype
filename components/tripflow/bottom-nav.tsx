"use client"

import { Home, Briefcase, Plus, FileText, User } from "lucide-react"

interface BottomNavProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const tabs = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "viajes", label: "Viajes", icon: Briefcase },
  { id: "add", label: "", icon: Plus },
  { id: "registros", label: "Registros", icon: FileText },
  { id: "perfil", label: "Perfil", icon: User },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50" role="navigation" aria-label="Navegación principal">
      <div className="flex items-center justify-around max-w-md mx-auto px-2 py-1">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          const isCenter = tab.id === "add"

          if (isCenter) {
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="flex items-center justify-center w-14 h-14 rounded-full bg-tf-navy text-card -mt-5 shadow-lg"
                aria-label="Agregar"
              >
                <Plus className="h-7 w-7" />
              </button>
            )
          }

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-0.5 py-2 px-3 text-xs transition-colors ${
                isActive ? "text-tf-navy font-semibold" : "text-muted-foreground"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
