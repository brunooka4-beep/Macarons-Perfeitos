"use client"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { AlertTriangle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const troubleshootingData = [
  {
    problem: "Rachou em cima",
    cause: "Pele fraca",
    solution: "Secar mais tempo antes de assar",
  },
  {
    problem: "Oco por dentro",
    cause: "Forno quente demais",
    solution: "Reduzir temperatura em 5-10°C",
  },
  {
    problem: "Torto / desnivelado",
    cause: "Calor desigual",
    solution: "Girar a forma durante o assamento",
  },
  {
    problem: "Perdeu a cor",
    cause: "Temperatura muito alta",
    solution: "Use corantes em gel e forno mais baixo",
  },
]

export function TroubleshootingCenter() {
  const [open, setOpen] = useState(false)

  return (
    <section className="mb-8">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Card className="cursor-pointer overflow-hidden border-none bg-gradient-to-r from-[#E30B5C] to-[#c00a4d] shadow-xl transition-transform hover:scale-[1.01]">
            <CardContent className="flex flex-col items-center gap-4 p-6 sm:flex-row sm:justify-between sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20">
                  <AlertTriangle className="h-7 w-7 text-white" />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="font-serif text-xl font-bold text-white sm:text-2xl">SOS Macaron</h3>
                  <p className="text-sm text-white/90">Por que rachou? Por que ficou oco? Descubra as soluções.</p>
                </div>
              </div>
              <Button size="lg" className="bg-white text-[#E30B5C] hover:bg-white/90">
                Ver Guia Completo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </DialogTrigger>

        <DialogContent className="border-none bg-[#FFF0F5] sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 font-serif text-2xl text-[#4a3728]">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E30B5C]">
                <AlertTriangle className="h-5 w-5 text-white" />
              </div>
              Guia de Erros - Troubleshooting
            </DialogTitle>
          </DialogHeader>

          <div className="mt-4 overflow-hidden rounded-lg bg-white/80">
            {/* Desktop View */}
            <table className="hidden w-full md:table">
              <thead>
                <tr className="bg-[#4a3728] text-white">
                  <th className="p-3 text-left font-serif text-sm font-semibold">Problema</th>
                  <th className="p-3 text-left font-serif text-sm font-semibold">Causa</th>
                  <th className="p-3 text-left font-serif text-sm font-semibold">Solução</th>
                </tr>
              </thead>
              <tbody>
                {troubleshootingData.map((item, i) => (
                  <tr key={i} className={`border-b border-[#F5F0E6] ${i % 2 === 0 ? "bg-white" : "bg-[#FFF0F5]/50"}`}>
                    <td className="p-3 text-sm font-medium text-[#E30B5C]">{item.problem}</td>
                    <td className="p-3 text-sm text-[#6b5344]">{item.cause}</td>
                    <td className="p-3 text-sm text-[#4a3728]">{item.solution}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile View */}
            <div className="grid gap-4 p-4 md:hidden">
              {troubleshootingData.map((item, i) => (
                <div key={i} className="rounded-lg border border-[#F5F0E6] bg-white p-4 shadow-sm">
                  <div className="mb-2 border-b border-[#F5F0E6] pb-2">
                    <span className="font-serif text-sm font-semibold text-[#E30B5C]">{item.problem}</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-semibold text-[#6b5344]">Causa: </span>
                      <span className="text-[#6b5344]">{item.cause}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#4a3728]">Solução: </span>
                      <span className="text-[#4a3728]">{item.solution}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-lg border-l-4 border-[#93C572] bg-white/60 p-4">
            <p className="font-serif text-sm font-semibold text-[#4a3728]">Lembre-se:</p>
            <p className="text-sm text-[#6b5344]">
              Macaron perfeito não é sorte. É técnica + adaptação ao clima brasileiro.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
