"use client"

import { useState } from "react"
import { Search, Filter, ChevronRight, Receipt } from "lucide-react"
import { useTrip } from "@/lib/trip-context"
import { CategoryIcon } from "./category-icon"

export function RecordsList() {
  const { activeTrip, expenses, getExpensesForTrip } = useTrip()
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")

  if (!activeTrip) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Receipt className="w-8 h-8 text-muted-foreground" />
        </div>
        <p className="text-base font-bold text-foreground mb-1">No hay viaje activo</p>
        <p className="text-sm text-muted-foreground">Selecciona un viaje para ver tus registros</p>
      </div>
    )
  }

  const tripExpenses = getExpensesForTrip(activeTrip.id)
  const categories = activeTrip.categories

  const filtered = tripExpenses
    .filter((exp) => {
      const matchesSearch =
        searchQuery === "" ||
        exp.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory =
        filterCategory === "all" || exp.categoryId === filterCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  // Group by date
  const grouped: Record<string, typeof filtered> = {}
  filtered.forEach((exp) => {
    const today = new Date().toISOString().split("T")[0]
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0]
    let label = new Date(exp.date).toLocaleDateString("es-DO", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    if (exp.date === today) label = "Hoy"
    else if (exp.date === yesterday) label = "Ayer"

    if (!grouped[label]) grouped[label] = []
    grouped[label].push(exp)
  })

  const totalFiltered = filtered.reduce((sum, e) => sum + e.amount, 0)

  return (
    <div className="flex flex-col gap-4 pb-4">
      {/* Header */}
      <div className="px-4 pt-4">
        <h1 className="text-xl font-bold text-foreground mb-1">Registros</h1>
        <p className="text-sm text-muted-foreground">{activeTrip.name}</p>
      </div>

      {/* Search + Total */}
      <div className="mx-4 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-card rounded-xl border border-border">
            <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              placeholder="Buscar gasto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 text-sm text-foreground placeholder:text-muted-foreground bg-transparent outline-none"
            />
          </div>
        </div>

        {/* Category filter chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
          <button
            onClick={() => setFilterCategory("all")}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              filterCategory === "all"
                ? "bg-tf-navy text-card"
                : "bg-card text-muted-foreground border border-border"
            }`}
          >
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                filterCategory === cat.id
                  ? "text-card"
                  : "bg-card text-muted-foreground border border-border"
              }`}
              style={filterCategory === cat.id ? { backgroundColor: cat.color } : undefined}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-card rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Total de gastos filtrados</p>
            <p className="text-lg font-bold text-foreground">
              {activeTrip.currency}{totalFiltered.toLocaleString("es-DO", { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div className="bg-muted rounded-xl px-3 py-1.5">
            <p className="text-xs font-semibold text-foreground">{filtered.length} registros</p>
          </div>
        </div>
      </div>

      {/* Expense list grouped by date */}
      {Object.keys(grouped).length === 0 ? (
        <div className="mx-4 bg-card rounded-2xl p-8 flex flex-col items-center text-center">
          <Receipt className="w-10 h-10 text-muted-foreground mb-3" />
          <p className="text-sm font-semibold text-foreground">No se encontraron registros</p>
          <p className="text-xs text-muted-foreground mt-1">Intenta con otra busqueda o filtro</p>
        </div>
      ) : (
        Object.entries(grouped).map(([dateLabel, exps]) => (
          <div key={dateLabel} className="mx-4">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
              {dateLabel}
            </p>
            <div className="bg-card rounded-2xl overflow-hidden">
              {exps.map((exp, i) => {
                const cat = categories.find((c) => c.id === exp.categoryId)
                return (
                  <div
                    key={exp.id}
                    className={`flex items-center gap-3 p-4 ${
                      i < exps.length - 1 ? "border-b border-border" : ""
                    }`}
                  >
                    {cat && <CategoryIcon icon={cat.icon} color={cat.color} />}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{exp.description}</p>
                      <p className="text-xs text-muted-foreground">{cat?.name}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-bold text-foreground">
                        {activeTrip.currency} {exp.amount.toLocaleString("es-DO")}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  </div>
                )
              })}
            </div>
          </div>
        ))
      )}
    </div>
  )
}
