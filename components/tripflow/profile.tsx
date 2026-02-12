"use client"

import {
  User,
  Settings,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Plane,
  Wallet,
  Globe,
} from "lucide-react"
import { useTrip } from "@/lib/trip-context"

export function Profile() {
  const { trips, expenses } = useTrip()

  const totalTrips = trips.length
  const totalExpenses = expenses.length
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0)

  const menuSections = [
    {
      title: "Cuenta",
      items: [
        { icon: User, label: "Informacion Personal", color: "#1e3a5f" },
        { icon: Bell, label: "Notificaciones", color: "#f59e0b" },
        { icon: Globe, label: "Idioma y Moneda", color: "#22a861" },
      ],
    },
    {
      title: "Configuracion",
      items: [
        { icon: Settings, label: "Preferencias", color: "#6b7280" },
        { icon: Shield, label: "Privacidad y Seguridad", color: "#1e3a5f" },
      ],
    },
    {
      title: "Soporte",
      items: [
        { icon: HelpCircle, label: "Centro de Ayuda", color: "#3b82f6" },
      ],
    },
  ]

  return (
    <div className="flex flex-col gap-4 pb-4">
      {/* Profile Card */}
      <div className="mx-4 mt-4 bg-card rounded-2xl p-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-tf-navy flex items-center justify-center flex-shrink-0">
            <span className="text-2xl font-bold text-card">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-bold text-foreground">Juan Dominguez</h2>
            <p className="text-sm text-muted-foreground">juan.dominguez@email.com</p>
          </div>
          <button className="p-2 rounded-xl bg-muted" aria-label="Editar perfil">
            <Settings className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-4 grid grid-cols-3 gap-3">
        <div className="bg-card rounded-2xl p-3 flex flex-col items-center">
          <div className="w-10 h-10 rounded-xl bg-[#e8eef5] flex items-center justify-center mb-2">
            <Plane className="w-5 h-5 text-tf-navy" />
          </div>
          <p className="text-lg font-bold text-foreground">{totalTrips}</p>
          <p className="text-xs text-muted-foreground">Viajes</p>
        </div>
        <div className="bg-card rounded-2xl p-3 flex flex-col items-center">
          <div className="w-10 h-10 rounded-xl bg-[#dcfce7] flex items-center justify-center mb-2">
            <Wallet className="w-5 h-5 text-tf-green" />
          </div>
          <p className="text-lg font-bold text-foreground">{totalExpenses}</p>
          <p className="text-xs text-muted-foreground">Gastos</p>
        </div>
        <div className="bg-card rounded-2xl p-3 flex flex-col items-center">
          <div className="w-10 h-10 rounded-xl bg-[#fef3c7] flex items-center justify-center mb-2">
            <Globe className="w-5 h-5 text-tf-orange" />
          </div>
          <p className="text-lg font-bold text-foreground text-center text-sm">
            {totalSpent > 0 ? `${(totalSpent / 1000).toFixed(0)}K` : "0"}
          </p>
          <p className="text-xs text-muted-foreground">Gastado</p>
        </div>
      </div>

      {/* Menu Sections */}
      {menuSections.map((section) => (
        <div key={section.title} className="mx-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
            {section.title}
          </p>
          <div className="bg-card rounded-2xl overflow-hidden">
            {section.items.map((item, i) => {
              const Icon = item.icon
              return (
                <button
                  key={item.label}
                  className={`flex items-center gap-3 w-full p-4 text-left ${
                    i < section.items.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <Icon className="w-4.5 h-4.5" style={{ color: item.color }} size={18} />
                  </div>
                  <span className="flex-1 text-sm font-medium text-foreground">{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {/* Logout */}
      <div className="mx-4">
        <button className="flex items-center gap-3 w-full bg-card rounded-2xl p-4 text-left">
          <div className="w-9 h-9 rounded-xl bg-[#fee2e2] flex items-center justify-center flex-shrink-0">
            <LogOut className="w-4 h-4 text-tf-red" />
          </div>
          <span className="flex-1 text-sm font-medium text-tf-red">Cerrar Sesion</span>
        </button>
      </div>

      {/* Version */}
      <p className="text-center text-xs text-muted-foreground mt-2">TripFlow v1.0.0</p>
    </div>
  )
}
