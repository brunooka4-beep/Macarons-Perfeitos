"use client"

import { HeroHeader } from "@/components/hero-header"
import { TrinityMethodology } from "@/components/trinity-methodology"
import { EnvironmentMastery } from "@/components/environment-mastery"
import { FillingsLibrary } from "@/components/fillings-library"
import { TroubleshootingCenter } from "@/components/troubleshooting-center"

export function MacaronDashboard() {
  return (
    <div className="min-h-screen bg-[#FFF0F5]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <HeroHeader />
        <TrinityMethodology />
        <EnvironmentMastery />
        <FillingsLibrary />
        <TroubleshootingCenter />
      </div>
    </div>
  )
}
