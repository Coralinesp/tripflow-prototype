"use client"

import { MapPin, Calendar, ChevronRight, Plus, Plane } from "lucide-react"
import { useTrip } from "@/lib/trip-context"

interface TripsListProps {
  onCreateTrip: () => void
  onSelectTrip: (tripId: string) => void
}

export function TripsList({ onCreateTrip, onSelectTrip }: TripsListProps) {
  const { trips, activeTrip, setActiveTrip, getTotalSpent } = useTrip()

  const handleSelectTrip = (tripId: string) => {
    setActiveTrip(tripId)
    onSelectTrip(tripId)
  }

  return (
    <div className="flex flex-col gap-4 pb-4">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4">
        <h1 className="text-xl font-bold text-foreground">Mis Viajes</h1>
        <button
          onClick={onCreateTrip}
          className="flex items-center gap-1.5 px-4 py-2 bg-tf-green text-card rounded-xl text-sm font-semibold"
        >
          <Plus className="w-4 h-4" />
          Nuevo Viaje
        </button>
      </div>

      {/* Active Trip Banner */}
      {activeTrip && (
        <div className="mx-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Viaje Activo</p>
          <button
            onClick={() => handleSelectTrip(activeTrip.id)}
            className="w-full bg-tf-navy rounded-2xl p-4 text-left"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Plane className="w-4 h-4 text-card/80" />
                  <h3 className="text-base font-bold text-card truncate">{activeTrip.name}</h3>
                </div>
                {activeTrip.destination && (
                  <div className="flex items-center gap-1.5 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-card/70" />
                    <span className="text-sm text-card/80">{activeTrip.destination}</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 mb-3">
                  <Calendar className="w-3.5 h-3.5 text-card/70" />
                  <span className="text-xs text-card/70">
                    {new Date(activeTrip.startDate).toLocaleDateString("es-DO", { day: "numeric", month: "short" })}
                    {" - "}
                    {new Date(activeTrip.endDate).toLocaleDateString("es-DO", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                </div>
                {/* Budget bar */}
                <div>
                  <div className="flex items-center justify-between text-xs text-card/80 mb-1">
                    <span>Gastado: {activeTrip.currency}{getTotalSpent(activeTrip.id).toLocaleString("es-DO")}</span>
                    <span>de {activeTrip.currency}{activeTrip.totalBudget.toLocaleString("es-DO")}</span>
                  </div>
                  <div className="w-full h-2 bg-card/20 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-tf-green transition-all"
                      style={{ width: `${Math.min((getTotalSpent(activeTrip.id) / activeTrip.totalBudget) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-card/60 flex-shrink-0 mt-1" />
            </div>
          </button>
        </div>
      )}

      {/* All Trips */}
      {trips.length > 1 && (
        <div className="mx-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Otros Viajes</p>
          <div className="flex flex-col gap-3">
            {trips
              .filter((t) => t.id !== activeTrip?.id)
              .map((trip) => {
                const spent = getTotalSpent(trip.id)
                const pct = trip.totalBudget > 0 ? Math.round((spent / trip.totalBudget) * 100) : 0

                return (
                  <button
                    key={trip.id}
                    onClick={() => handleSelectTrip(trip.id)}
                    className="w-full bg-card rounded-2xl p-4 text-left flex items-center gap-3"
                  >
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                      <Plane className="w-6 h-6 text-tf-navy" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-foreground truncate">{trip.name}</h3>
                      {trip.destination && (
                        <p className="text-xs text-muted-foreground truncate">{trip.destination}</p>
                      )}
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-tf-green transition-all"
                            style={{ width: `${Math.min(pct, 100)}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">{pct}%</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  </button>
                )
              })}
          </div>
        </div>
      )}

      {/* Empty state */}
      {trips.length === 0 && (
        <div className="mx-4 bg-card rounded-2xl p-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Plane className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-base font-bold text-foreground mb-1">No tienes viajes</h3>
          <p className="text-sm text-muted-foreground mb-4">Crea tu primer viaje para empezar a gestionar tus gastos</p>
          <button
            onClick={onCreateTrip}
            className="flex items-center gap-2 px-5 py-2.5 bg-tf-green text-card rounded-xl text-sm font-semibold"
          >
            <Plus className="w-4 h-4" />
            Crear Viaje
          </button>
        </div>
      )}
    </div>
  )
}
