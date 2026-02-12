"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export interface Category {
  id: string
  name: string
  icon: string
  color: string
  budget: number
}

export interface Expense {
  id: string
  description: string
  amount: number
  categoryId: string
  date: string
  tripId: string
}

export interface Trip {
  id: string
  name: string
  destination: string
  startDate: string
  endDate: string
  currency: string
  totalBudget: number
  categories: Category[]
}

interface TripContextType {
  trips: Trip[]
  activeTrip: Trip | null
  expenses: Expense[]
  addTrip: (trip: Omit<Trip, "id">) => void
  addExpense: (expense: Omit<Expense, "id">) => void
  setActiveTrip: (tripId: string) => void
  getExpensesForTrip: (tripId: string) => Expense[]
  getTotalSpent: (tripId: string) => number
  getCategorySpent: (tripId: string, categoryId: string) => number
  getCategoryExpenseCount: (tripId: string, categoryId: string) => number
}

const TripContext = createContext<TripContextType | undefined>(undefined)

const defaultCategories: Category[] = [
  { id: "alojamiento", name: "Alojamiento", icon: "bed", color: "#1e3a5f", budget: 40000 },
  { id: "comida", name: "Comida", icon: "utensils", color: "#f59e0b", budget: 25000 },
  { id: "transporte", name: "Transporte", icon: "car", color: "#ef4444", budget: 15000 },
  { id: "entretenimiento", name: "Entretenimiento", icon: "ticket", color: "#f97316", budget: 15000 },
  { id: "imprevistos", name: "Imprevistos", icon: "tool", color: "#3b82f6", budget: 5000 },
]

const sampleTrip: Trip = {
  id: "trip-1",
  name: "Japón 2026",
  destination: "Tokio, Japón",
  startDate: "2026-03-01",
  endDate: "2026-03-15",
  currency: "RD$",
  totalBudget: 100000,
  categories: defaultCategories,
}

const sampleExpenses: Expense[] = [
  { id: "exp-1", description: "Hotel Sheratón", amount: 10000, categoryId: "alojamiento", date: "2026-03-01", tripId: "trip-1" },
  { id: "exp-2", description: "Restaurante La Locanda", amount: 2000, categoryId: "comida", date: "2026-03-02", tripId: "trip-1" },
  { id: "exp-3", description: "Ramen Ichiraku", amount: 2000, categoryId: "comida", date: "2026-03-01", tripId: "trip-1" },
  { id: "exp-4", description: "Gasolina Premium", amount: 1000, categoryId: "transporte", date: "2026-03-02", tripId: "trip-1" },
  { id: "exp-5", description: "Taxi al aeropuerto", amount: 3000, categoryId: "transporte", date: "2026-03-01", tripId: "trip-1" },
  { id: "exp-6", description: "Museo Nacional", amount: 1500, categoryId: "entretenimiento", date: "2026-03-01", tripId: "trip-1" },
  { id: "exp-7", description: "Tour guiado", amount: 2500, categoryId: "entretenimiento", date: "2026-03-02", tripId: "trip-1" },
  { id: "exp-8", description: "Paraguas de emergencia", amount: 500, categoryId: "imprevistos", date: "2026-03-01", tripId: "trip-1" },
]

export function TripProvider({ children }: { children: ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>([sampleTrip])
  const [expenses, setExpenses] = useState<Expense[]>(sampleExpenses)
  const [activeTripId, setActiveTripId] = useState<string>("trip-1")

  const activeTrip = trips.find((t) => t.id === activeTripId) || null

  const addTrip = useCallback((trip: Omit<Trip, "id">) => {
    const newTrip: Trip = { ...trip, id: `trip-${Date.now()}` }
    setTrips((prev) => [...prev, newTrip])
    setActiveTripId(newTrip.id)
  }, [])

  const addExpense = useCallback((expense: Omit<Expense, "id">) => {
    const newExpense: Expense = { ...expense, id: `exp-${Date.now()}` }
    setExpenses((prev) => [...prev, newExpense])
  }, [])

  const setActiveTrip = useCallback((tripId: string) => {
    setActiveTripId(tripId)
  }, [])

  const getExpensesForTrip = useCallback(
    (tripId: string) => expenses.filter((e) => e.tripId === tripId),
    [expenses]
  )

  const getTotalSpent = useCallback(
    (tripId: string) => expenses.filter((e) => e.tripId === tripId).reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  )

  const getCategorySpent = useCallback(
    (tripId: string, categoryId: string) =>
      expenses.filter((e) => e.tripId === tripId && e.categoryId === categoryId).reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  )

  const getCategoryExpenseCount = useCallback(
    (tripId: string, categoryId: string) =>
      expenses.filter((e) => e.tripId === tripId && e.categoryId === categoryId).length,
    [expenses]
  )

  return (
    <TripContext.Provider
      value={{
        trips,
        activeTrip,
        expenses,
        addTrip,
        addExpense,
        setActiveTrip,
        getExpensesForTrip,
        getTotalSpent,
        getCategorySpent,
        getCategoryExpenseCount,
      }}
    >
      {children}
    </TripContext.Provider>
  )
}

export function useTrip() {
  const context = useContext(TripContext)
  if (context === undefined) {
    throw new Error("useTrip must be used within a TripProvider")
  }
  return context
}
