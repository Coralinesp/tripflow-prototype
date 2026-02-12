"use client"

import { useState } from "react"
import {
  Plane, DollarSign, Wallet, Trash2, Plus, Palette,
  Utensils, Bed, Car, PartyPopper, Wrench, ShoppingBag,
  Heart, Ticket, Coffee, Gift, Briefcase, GraduationCap,
  Fuel, Wifi, Camera, Music, Dumbbell, Pill
} from "lucide-react"
import { useTrip, type Category } from "@/lib/trip-context"

const ICON_OPTIONS = [
  { key: "utensils", icon: Utensils, label: "Comida" },
  { key: "bed", icon: Bed, label: "Alojamiento" },
  { key: "car", icon: Car, label: "Transporte" },
  { key: "party", icon: PartyPopper, label: "Entretenimiento" },
  { key: "wrench", icon: Wrench, label: "Herramienta" },
  { key: "shopping", icon: ShoppingBag, label: "Compras" },
  { key: "heart", icon: Heart, label: "Salud" },
  { key: "ticket", icon: Ticket, label: "Boletos" },
  { key: "coffee", icon: Coffee, label: "Cafe" },
  { key: "gift", icon: Gift, label: "Regalos" },
  { key: "briefcase", icon: Briefcase, label: "Negocios" },
  { key: "graduation", icon: GraduationCap, label: "Educacion" },
  { key: "fuel", icon: Fuel, label: "Gasolina" },
  { key: "wifi", icon: Wifi, label: "Internet" },
  { key: "camera", icon: Camera, label: "Fotos" },
  { key: "music", icon: Music, label: "Musica" },
  { key: "dumbbell", icon: Dumbbell, label: "Gym" },
  { key: "pill", icon: Pill, label: "Medicina" },
]

function getIconComponent(key: string) {
  return ICON_OPTIONS.find((i) => i.key === key)?.icon || Wrench
}

interface CreateTripProps {
  onComplete: () => void
  onCancel: () => void
}

const defaultCategoryNames = [
  { name: "Alojamiento", icon: "bed", color: "#1e3a5f" },
  { name: "Comida", icon: "utensils", color: "#f59e0b" },
  { name: "Salud", icon: "tool", color: "#3b82f6" },
]

export function CreateTrip({ onComplete, onCancel }: CreateTripProps) {
  const { addTrip } = useTrip()
  const [name, setName] = useState("")
  const [destination, setDestination] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [currency, setCurrency] = useState("")
  const [totalBudget, setTotalBudget] = useState("")
  const [categories, setCategories] = useState<{ name: string; budget: string; icon: string; color: string }[]>(
    defaultCategoryNames.map((c) => ({ name: c.name, budget: "", icon: c.icon, color: c.color }))
  )

  const [colorPickerIndex, setColorPickerIndex] = useState<number | null>(null)
  const [iconPickerIndex, setIconPickerIndex] = useState<number | null>(null)

  const colorOptions = [
    "#1e3a5f", "#3b82f6", "#06b6d4", "#22a861", "#84cc16",
    "#f59e0b", "#f97316", "#ef4444", "#ec4899", "#8b5cf6",
  ]

  const addCategory = () => {
    setCategories([...categories, { name: "", budget: "", icon: "tool", color: "#6b7280" }])
  }

  const removeCategory = (index: number) => {
    setCategories(categories.filter((_, i) => i !== index))
    if (colorPickerIndex === index) setColorPickerIndex(null)
    if (iconPickerIndex === index) setIconPickerIndex(null)
  }

  const updateCategory = (index: number, field: "name" | "budget", value: string) => {
    const updated = [...categories]
    updated[index] = { ...updated[index], [field]: value }
    setCategories(updated)
  }

  const updateCategoryColor = (index: number, color: string) => {
    const updated = [...categories]
    updated[index] = { ...updated[index], color }
    setCategories(updated)
    setColorPickerIndex(null)
  }

  const updateCategoryIcon = (index: number, icon: string) => {
    const updated = [...categories]
    updated[index] = { ...updated[index], icon }
    setCategories(updated)
    setIconPickerIndex(null)
  }

  const handleSubmit = () => {
    if (!name || !startDate || !endDate || !totalBudget) return

    const tripCategories: Category[] = categories
      .filter((c) => c.name)
      .map((c, i) => ({
        id: c.name.toLowerCase().replace(/\s+/g, "-"),
        name: c.name,
        icon: c.icon,
        color: c.color,
        budget: parseFloat(c.budget) || 0,
      }))

    addTrip({
      name,
      destination,
      startDate,
      endDate,
      currency: currency || "RD$",
      totalBudget: parseFloat(totalBudget),
      categories: tripCategories,
    })

    onComplete()
  }

  return (
    <div className="flex flex-col gap-4 pb-4">
      {/* Breadcrumb */}
      <div className="px-4 pt-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Viajes</span>
          <span>{">"}</span>
          <span className="text-foreground">Crear nuevo viaje</span>
        </div>
      </div>

      {/* Trip Data */}
      <section className="mx-4 bg-card rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <Plane className="w-5 h-5 text-tf-navy" />
          <h2 className="text-lg font-bold text-foreground">Datos del Viaje</h2>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium text-foreground">
              Nombre del viaje<span className="text-tf-red">*</span>
            </label>
            <input
              type="text"
              placeholder="Ej: Japon 2026"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full px-3 py-2.5 bg-muted rounded-xl text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-tf-navy"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Destino</label>
            <input
              type="text"
              placeholder="Coloque aqui la ubicacion"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="mt-1 w-full px-3 py-2.5 bg-muted rounded-xl text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-tf-navy"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-foreground">
                Fecha de llegada<span className="text-tf-red">*</span>
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-1 w-full px-3 py-2.5 bg-muted rounded-xl text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-tf-navy"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">
                Fecha de regreso<span className="text-tf-red">*</span>
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="mt-1 w-full px-3 py-2.5 bg-muted rounded-xl text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-tf-navy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Currency */}
      <section className="mx-4 bg-card rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <DollarSign className="w-5 h-5 text-tf-green" />
          <h2 className="text-lg font-bold text-foreground">Moneda</h2>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">
            Moneda<span className="text-tf-red">*</span>
          </label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="mt-1 w-full px-3 py-2.5 bg-muted rounded-xl text-sm text-foreground outline-none focus:ring-2 focus:ring-tf-navy appearance-none"
          >
            <option value="">Selecciona la moneda a utilizar</option>
            <option value="RD$">RD$ - Peso Dominicano</option>
            <option value="US$">US$ - Dolar Americano</option>
            <option value="EUR">EUR - Euro</option>
          </select>
        </div>
      </section>

      {/* Budget */}
      <section className="mx-4 bg-card rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <Wallet className="w-5 h-5 text-tf-navy" />
          <h2 className="text-lg font-bold text-foreground">Presupuesto</h2>
        </div>

        <div className="mb-4">
          <label className="text-sm font-medium text-foreground">
            Presupuesto total<span className="text-tf-red">*</span>
          </label>
          <input
            type="number"
            placeholder="0.00"
            value={totalBudget}
            onChange={(e) => setTotalBudget(e.target.value)}
            className="mt-1 w-full px-3 py-2.5 bg-muted rounded-xl text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-tf-navy"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Categorias</label>
          <div className="flex flex-col gap-3">
            {categories.map((cat, index) => {
              const IconComp = getIconComponent(cat.icon)
              return (
                <div key={index} className="relative">
                  {/* Row */}
                  <div className="flex items-center gap-1.5 min-w-0">
                    {/* Icon button */}
                    <button
                      onClick={() => {
                        setIconPickerIndex(iconPickerIndex === index ? null : index)
                        setColorPickerIndex(null)
                      }}
                      className="shrink-0 w-8 h-8 rounded-lg bg-tf-green text-card flex items-center justify-center"
                      aria-label="Seleccionar icono"
                    >
                      <IconComp className="w-4 h-4" />
                    </button>
                    {/* Color button */}
                    <button
                      onClick={() => {
                        setColorPickerIndex(colorPickerIndex === index ? null : index)
                        setIconPickerIndex(null)
                      }}
                      className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border-2 transition-colors"
                      style={{ backgroundColor: `${cat.color}20`, borderColor: cat.color }}
                      aria-label="Seleccionar color"
                    >
                      <Palette className="w-4 h-4" style={{ color: cat.color }} />
                    </button>
                    {/* Name */}
                    <input
                      type="text"
                      placeholder="Nombre"
                      value={cat.name}
                      onChange={(e) => updateCategory(index, "name", e.target.value)}
                      className="min-w-0 flex-1 px-2 py-2 bg-muted rounded-xl text-sm text-foreground placeholder:text-muted-foreground outline-none"
                    />
                    {/* Budget */}
                    <input
                      type="number"
                      placeholder="0.00"
                      value={cat.budget}
                      onChange={(e) => updateCategory(index, "budget", e.target.value)}
                      className="shrink-0 w-20 px-2 py-2 bg-muted rounded-xl text-sm text-foreground placeholder:text-muted-foreground outline-none"
                    />
                    {/* Delete */}
                    <button
                      onClick={() => removeCategory(index)}
                      className="shrink-0 w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-tf-red transition-colors"
                      aria-label="Eliminar categoria"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Icon Picker Dropdown */}
                  {iconPickerIndex === index && (
                    <div className="mt-2 z-20 bg-card rounded-xl border border-border shadow-lg p-3">
                      <p className="text-xs font-medium text-muted-foreground mb-2">Selecciona un icono</p>
                      <div className="grid grid-cols-6 gap-2">
                        {ICON_OPTIONS.map((opt) => {
                          const OptIcon = opt.icon
                          return (
                            <button
                              key={opt.key}
                              onClick={() => updateCategoryIcon(index, opt.key)}
                              className={`flex flex-col items-center gap-1 p-1.5 rounded-lg transition-colors ${
                                cat.icon === opt.key
                                  ? "bg-tf-navy text-card"
                                  : "hover:bg-muted text-foreground"
                              }`}
                              aria-label={opt.label}
                            >
                              <OptIcon className="w-4 h-4" />
                              <span className="text-[10px] leading-tight truncate w-full text-center">{opt.label}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Color Picker Dropdown */}
                  {colorPickerIndex === index && (
                    <div className="mt-2 z-20 bg-card rounded-xl border border-border shadow-lg p-3">
                      <p className="text-xs font-medium text-muted-foreground mb-2">Selecciona un color</p>
                      <div className="grid grid-cols-5 gap-2">
                        {colorOptions.map((color) => (
                          <button
                            key={color}
                            onClick={() => updateCategoryColor(index, color)}
                            className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                              cat.color === color ? "border-foreground scale-110" : "border-transparent"
                            }`}
                            style={{ backgroundColor: color }}
                            aria-label={`Color ${color}`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          <button
            onClick={addCategory}
            className="mt-3 flex items-center gap-2 px-4 py-2.5 bg-tf-navy text-card rounded-xl text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Agregar
          </button>
        </div>
      </section>

      {/* Actions */}
      <div className="flex gap-3 mx-4 mt-2">
        <button
          onClick={onCancel}
          className="flex-1 py-3 rounded-xl border border-border text-foreground text-sm font-medium"
        >
          Cancelar
        </button>
        <button
          onClick={handleSubmit}
          className="flex-1 py-3 rounded-xl bg-tf-green text-card text-sm font-bold"
        >
          Crear Viaje
        </button>
      </div>
    </div>
  )
}
