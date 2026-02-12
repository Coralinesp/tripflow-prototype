"use client"

import { useState } from "react"
import { FileText, LayoutGrid, Camera, ImageIcon, ChevronDown, ChevronUp, Plus } from "lucide-react"
import { useTrip } from "@/lib/trip-context"
import { CategoryIcon } from "./category-icon"

interface AddExpenseProps {
  onComplete: () => void
  onCancel: () => void
}

export function AddExpense({ onComplete, onCancel }: AddExpenseProps) {
  const { activeTrip, trips, addExpense } = useTrip()
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [date, setDate] = useState("")
  const [selectedTripId, setSelectedTripId] = useState(activeTrip?.id || "")
  const [selectedCategory, setSelectedCategory] = useState("")

  const selectedTrip = trips.find((t) => t.id === selectedTripId)
  const categories = selectedTrip?.categories || activeTrip?.categories || []

  const handleSubmit = () => {
    if (!amount || !selectedCategory || !selectedTripId) return

    addExpense({
      description: description || "Gasto sin descripcion",
      amount: parseFloat(amount),
      categoryId: selectedCategory,
      date: date || new Date().toISOString().split("T")[0],
      tripId: selectedTripId,
    })

    onComplete()
  }

  return (
    <div className="flex flex-col gap-4 pb-4">
      {/* Breadcrumb */}
      <div className="px-4 pt-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Gastos</span>
          <span>{">"}</span>
          <span className="text-foreground">Crear nuevo gasto</span>
        </div>
      </div>

      {/* Amount */}
      <section className="mx-4 bg-card rounded-2xl p-4">
        <h2 className="text-center text-lg font-bold text-foreground mb-3">
          Monto<span className="text-tf-red">*</span>
        </h2>
        <div className="flex items-center border border-border rounded-xl overflow-hidden">
          <span className="px-4 py-3 text-lg text-muted-foreground bg-muted">$</span>
          <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="flex-1 px-3 py-3 text-lg text-foreground placeholder:text-muted-foreground outline-none bg-card"
          />
          <div className="flex flex-col border-l border-border">
            <button className="px-3 py-1 hover:bg-muted transition-colors" aria-label="Incrementar">
              <ChevronUp className="w-4 h-4 text-muted-foreground" />
            </button>
            <button className="px-3 py-1 hover:bg-muted transition-colors border-t border-border" aria-label="Decrementar">
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="mx-4 bg-card rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-tf-navy" />
          <h2 className="text-lg font-bold text-foreground">Detalles</h2>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium text-foreground">
              Descripcion<span className="text-tf-red">*</span>
            </label>
            <input
              type="text"
              placeholder="Ej: cena en restaurante"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full px-3 py-2.5 bg-muted rounded-xl text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-tf-navy"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">
              Fecha<span className="text-tf-red">*</span>
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full px-3 py-2.5 bg-muted rounded-xl text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-tf-navy"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">
              Viaje Asociado<span className="text-tf-red">*</span>
            </label>
            <select
              value={selectedTripId}
              onChange={(e) => setSelectedTripId(e.target.value)}
              className="mt-1 w-full px-3 py-2.5 bg-muted rounded-xl text-sm text-foreground outline-none focus:ring-2 focus:ring-tf-navy appearance-none"
            >
              <option value="">Selecciona el viaje en que realizo este gasto</option>
              {trips.map((trip) => (
                <option key={trip.id} value={trip.id}>
                  {trip.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Category */}
      <section className="mx-4 bg-card rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <LayoutGrid className="w-5 h-5 text-tf-navy" />
          <h2 className="text-lg font-bold text-foreground">Categoria</h2>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-colors ${
                  isSelected
                    ? "border-tf-navy bg-[#e8eef5]"
                    : "border-border bg-card"
                }`}
              >
                <CategoryIcon icon={cat.icon} color={cat.color} />
                <span className={`text-xs font-medium ${isSelected ? "text-tf-navy" : "text-muted-foreground"}`}>
                  {cat.name}
                </span>
              </button>
            )
          })}
          <button className="flex flex-col items-center gap-2 p-3 rounded-xl border-2 border-border bg-card">
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
              <Plus className="w-5 h-5 text-muted-foreground" />
            </div>
            <span className="text-xs font-medium text-muted-foreground">Agregar</span>
          </button>
        </div>
      </section>

      {/* Receipt Photo */}
      <section className="mx-4 bg-card rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-tf-navy" />
          <h2 className="text-lg font-bold text-foreground">Foto del Recibo</h2>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button className="flex flex-col items-center gap-2 p-6 rounded-xl border-2 border-dashed border-tf-green bg-card">
            <Camera className="w-8 h-8 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">Tomar Foto</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-6 rounded-xl border-2 border-dashed border-border bg-card">
            <ImageIcon className="w-8 h-8 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">Galeria</span>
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
          Guardar Gasto
        </button>
      </div>
    </div>
  )
}
