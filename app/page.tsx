"use client"

import { useState } from "react"
import { TripProvider } from "@/lib/trip-context"
import { Header } from "@/components/tripflow/header"
import { BottomNav } from "@/components/tripflow/bottom-nav"
import { Dashboard } from "@/components/tripflow/dashboard"
import { TripsList } from "@/components/tripflow/trips-list"
import { CreateTrip } from "@/components/tripflow/create-trip"
import { AddExpense } from "@/components/tripflow/add-expense"
import { RecordsList } from "@/components/tripflow/records-list"
import { Profile } from "@/components/tripflow/profile"

type Screen =
  | "dashboard"
  | "trips-list"
  | "create-trip"
  | "add-expense"
  | "records"
  | "profile"

function TripFlowApp() {
  const [activeTab, setActiveTab] = useState("inicio")
  const [screen, setScreen] = useState<Screen>("dashboard")

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    if (tab === "inicio") setScreen("dashboard")
    else if (tab === "viajes") setScreen("trips-list")
    else if (tab === "add") setScreen("add-expense")
    else if (tab === "registros") setScreen("records")
    else if (tab === "perfil") setScreen("profile")
  }

  const goToDashboard = () => {
    setScreen("dashboard")
    setActiveTab("inicio")
  }

  const goToTripsList = () => {
    setScreen("trips-list")
    setActiveTab("viajes")
  }

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-background">
      <Header />
      <main className="flex-1 overflow-y-auto pb-20">
        {screen === "dashboard" && <Dashboard />}
        {screen === "trips-list" && (
          <TripsList
            onCreateTrip={() => setScreen("create-trip")}
            onSelectTrip={() => {
              setScreen("dashboard")
              setActiveTab("inicio")
            }}
          />
        )}
        {screen === "create-trip" && (
          <CreateTrip onComplete={goToTripsList} onCancel={goToTripsList} />
        )}
        {screen === "add-expense" && (
          <AddExpense onComplete={goToDashboard} onCancel={goToDashboard} />
        )}
        {screen === "records" && <RecordsList />}
        {screen === "profile" && <Profile />}
      </main>
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  )
}

export default function Page() {
  return (
    <TripProvider>
      <TripFlowApp />
    </TripProvider>
  )
}
