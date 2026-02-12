"use client"

import { ChevronRight, AlertTriangle, ExternalLink } from "lucide-react"
import { useTrip } from "@/lib/trip-context"
import { BudgetDonut } from "./budget-donut"
import { CategoryIcon } from "./category-icon"

export function Dashboard() {
  const { activeTrip, getTotalSpent, getCategorySpent, getCategoryExpenseCount, getExpensesForTrip } = useTrip()

  if (!activeTrip) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 p-8 text-center">
        <p className="text-lg font-semibold text-foreground mb-2">No tienes un viaje activo</p>
        <p className="text-sm text-muted-foreground">Crea un nuevo viaje desde la sección de Viajes</p>
      </div>
    )
  }

  const totalSpent = getTotalSpent(activeTrip.id)
  const budget = activeTrip.totalBudget
  const percentage = budget > 0 ? Math.round((totalSpent / budget) * 100) : 0
  const expenses = getExpensesForTrip(activeTrip.id)
  const recentExpenses = [...expenses].reverse().slice(0, 3)

  const isHealthy = percentage < 60
  const isWarning = percentage >= 60 && percentage < 85
  const isCritical = percentage >= 85

  const categoryDonutData = activeTrip.categories.map((cat) => ({
    name: cat.name,
    color: cat.color,
    amount: getCategorySpent(activeTrip.id, cat.id),
  }))

  return (
    <div className="flex flex-col gap-4 pb-4">
      {/* Status Banner */}
      <div
        className={`mx-4 mt-4 rounded-2xl p-5 flex items-center justify-between overflow-hidden relative ${
          isHealthy
            ? "bg-tf-green"
            : isWarning
            ? "bg-tf-orange"
            : "bg-tf-red"
        }`}
      >
        <div className="z-10">
          <h2 className="text-lg font-bold text-card">
            {isHealthy && "Sigue disfrutando!"}
            {isWarning && "Estas cerca del limite"}
            {isCritical && "Has superado tu presupuesto"}
          </h2>
          <p className="text-sm text-card/90">
            {isHealthy && "Tu presupuesto esta bajo control"}
            {isWarning && `Has gastado el ${percentage}% de tu presupuesto`}
            {isCritical && "Cuidado con tus gastos"}
          </p>
        </div>
        <div className="w-24 h-24 flex-shrink-0 rounded-full bg-card/10 flex items-center justify-center">
          <svg width="60" height="60" viewBox="0 0 60 60">
            <circle cx="30" cy="16" r="10" fill="#f5d0a9" />
            <rect x="18" y="26" width="24" height="28" rx="4" fill={isHealthy ? "#87ceeb" : isWarning ? "#fbbf24" : "#f87171"} />
            <circle cx="24" cy="14" r="3" fill="#333" />
            <circle cx="36" cy="14" r="3" fill="#333" />
            <path d="M20 8 C20 2, 40 2, 40 8" fill="#6b4513" />
            <path d="M18 6 C16 2, 22 0, 22 6" fill="#6b4513" />
            <path d="M38 6 C38 0, 44 2, 42 6" fill="#6b4513" />
          </svg>
        </div>
      </div>

      {/* Alerts Section */}
      {isCritical || isWarning ? (
        <section className="mx-4 bg-card rounded-2xl p-4">
          <h3 className="text-lg font-bold text-tf-green mb-3">Alertas</h3>
          <div className="flex flex-col gap-2">
            {(isCritical || percentage >= 80) && (
              <button className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border w-full text-left">
                <div className="w-10 h-10 rounded-xl bg-[#fee2e2] flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-tf-red" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-tf-red">Presupuesto cerca del limite</p>
                  <p className="text-xs text-muted-foreground">Has gastado el {percentage}% de tu presupuesto</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              </button>
            )}
            {getCategorySpent(activeTrip.id, "transporte") / (activeTrip.categories.find(c => c.id === "transporte")?.budget || 1) >= 0.25 && (
              <button className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border w-full text-left">
                <div className="w-10 h-10 rounded-xl bg-[#fef3c7] flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-tf-orange" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-tf-orange">Alerta de Transporte</p>
                  <p className="text-xs text-muted-foreground">
                    Has gastado el {Math.round((getCategorySpent(activeTrip.id, "transporte") / (activeTrip.categories.find(c => c.id === "transporte")?.budget || 1)) * 100)}% de tu presupuesto para transporte
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              </button>
            )}
          </div>
        </section>
      ) : null}

      {/* Budget Overview */}
      <section className="mx-4 bg-card rounded-2xl p-4">
        <h3 className="text-lg font-bold text-foreground mb-4">Presupuesto</h3>
        <div className="flex items-center gap-4">
          <BudgetDonut percentage={percentage} categories={categoryDonutData} />
          <div className="flex-1">
            <p className="text-xl font-bold text-tf-green">
              {activeTrip.currency}{totalSpent.toLocaleString("es-DO", { minimumFractionDigits: 2 })}
            </p>
            <div className="mt-2 w-full h-3 bg-border rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  isCritical ? "bg-tf-red" : isWarning ? "bg-tf-orange" : "bg-tf-green"
                }`}
                style={{ width: `${Math.min(percentage, 100)}%` }}
              />
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Presupuesto: <span className="font-bold text-foreground">{activeTrip.currency}{budget.toLocaleString("es-DO", { minimumFractionDigits: 2 })}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <div className="flex flex-col gap-3 mx-4">
        {activeTrip.categories.map((cat) => {
          const spent = getCategorySpent(activeTrip.id, cat.id)
          const count = getCategoryExpenseCount(activeTrip.id, cat.id)
          const catPercentage = cat.budget > 0 ? Math.min((spent / cat.budget) * 100, 100) : 0

          return (
            <button
              key={cat.id}
              className="flex items-center gap-3 bg-card rounded-2xl p-4 w-full text-left"
            >
              <CategoryIcon icon={cat.icon} color={cat.color} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-bold" style={{ color: cat.color }}>{cat.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {activeTrip.currency} {spent.toLocaleString("es-DO")}/{cat.budget.toLocaleString("es-DO")}
                  </span>
                </div>
                <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${catPercentage}%`, backgroundColor: cat.color }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{count} {count === 1 ? "Registro" : "Registros"}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            </button>
          )
        })}
      </div>

      {/* Recent Records */}
      {recentExpenses.length > 0 && (
        <section className="mx-4 bg-card rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-foreground">Ultimos Registros</h3>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex flex-col gap-3">
            {recentExpenses.map((exp) => {
              const cat = activeTrip.categories.find((c) => c.id === exp.categoryId)
              const today = new Date().toISOString().split("T")[0]
              const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0]
              let dateLabel = exp.date
              if (exp.date === today) dateLabel = "Hoy"
              else if (exp.date === yesterday) dateLabel = "Ayer"

              return (
                <button key={exp.id} className="flex items-center gap-3 w-full text-left">
                  {cat && <CategoryIcon icon={cat.icon} color={cat.color} size="sm" />}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{exp.description}</p>
                    <p className="text-xs text-muted-foreground">{cat?.name}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-semibold text-foreground">{activeTrip.currency} {exp.amount.toLocaleString("es-DO")}</p>
                    <p className="text-xs text-muted-foreground">{dateLabel}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                </button>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
