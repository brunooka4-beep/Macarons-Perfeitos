"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Wind, Flame, ThermometerSun, Hand } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const environmentCards = [
  {
    id: "drying",
    title: "Secagem sem Ar Condicionado",
    description: "O segredo para criar a pele que segura o vapor interno e força o crescimento do pezinho.",
    icon: Wind,
    techniques: [
      {
        name: "Forno Pré-aquecido Desligado",
        steps: [
          "Pré-aqueça o forno a 100°C por 10 min.",
          "Desligue o forno.",
          "Coloque os macarons com porta fechada.",
          "Tempo médio: 20–40 min.",
        ],
        advantage: "Controla umidade do ambiente",
      },
      {
        name: "Ventilador Cruzado",
        steps: ["Ventilador a 1 m de distância.", "Não direto sobre os macarons.", "Ambiente arejado."],
        advantage: "Rápido e uniforme",
      },
    ],
    test: {
      name: "Teste do Dedo (Infalível)",
      description: "Toque levemente a superfície. Não pode grudar nem marcar.",
    },
  },
  {
    id: "oven",
    title: "Dominando o Forno Doméstico",
    description: "Como controlar a temperatura e conseguir pezinhos perfeitos no seu forno de casa.",
    icon: Flame,
    tips: [
      "Use tabuleiro duplo para proteção",
      "Assar na grade do meio",
      "Colher de pau na porta nos primeiros 5 min",
      "Use termômetro interno (essencial!)",
    ],
    temperature: {
      ideal: "145–150°C",
      note: "Real no forno doméstico: varia muito",
    },
    feet: {
      title: "O Mito do Pezinho",
      requirements: ["Casca bem seca", "Choque térmico inicial", "Vapor preso corretamente"],
      commonError: "Secagem insuficiente",
    },
  },
]

export function EnvironmentMastery() {
  return (
    <section className="mb-12">
      <h2 className="mb-2 text-center font-serif text-2xl font-semibold text-[#4a3728] sm:text-3xl">
        Dominando o Ambiente
      </h2>
      <p className="mb-6 text-center text-[#6b5344]">
        Técnicas adaptadas para a confeiteira brasileira: forno doméstico, alta umidade
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        {environmentCards.map((card) => (
          <EnvironmentCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  )
}

function EnvironmentCard({ card }: { card: (typeof environmentCards)[0] }) {
  const Icon = card.icon
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Card className="group cursor-pointer border-none bg-gradient-to-br from-white to-[#F5F0E6] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <CardHeader className="flex flex-row items-center gap-4 pb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#93C572]/20 transition-colors group-hover:bg-[#93C572]/30">
              <Icon className="h-6 w-6 text-[#93C572]" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#4a3728]">{card.title}</h3>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-[#6b5344]">{card.description}</p>
            <p className="mt-3 text-xs font-medium text-[#E30B5C]">Clique para ver técnicas detalhadas</p>
          </CardContent>
        </Card>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto border-none bg-[#FFF0F5] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 font-serif text-xl text-[#4a3728]">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#93C572]">
              <Icon className="h-5 w-5 text-white" />
            </div>
            {card.title}
          </DialogTitle>
        </DialogHeader>

        {card.id === "drying" && (
          <div className="space-y-5">
            <p className="text-sm text-[#6b5344]">{card.description}</p>

            {card.techniques?.map((tech, i) => (
              <div key={i} className="rounded-lg bg-white/60 p-4">
                <h4 className="mb-3 font-serif font-semibold text-[#4a3728]">{tech.name}</h4>
                <ol className="mb-3 space-y-2">
                  {tech.steps.map((step, j) => (
                    <li key={j} className="flex gap-2 text-sm text-[#6b5344]">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#93C572] text-xs text-white">
                        {j + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
                <Badge className="bg-[#93C572] text-white">{tech.advantage}</Badge>
              </div>
            ))}

            <div className="flex items-start gap-3 rounded-lg border-l-4 border-[#E30B5C] bg-white/60 p-4">
              <Hand className="mt-0.5 h-5 w-5 text-[#E30B5C]" />
              <div>
                <h4 className="font-serif font-semibold text-[#E30B5C]">{card.test?.name}</h4>
                <p className="text-sm text-[#6b5344]">{card.test?.description}</p>
              </div>
            </div>
          </div>
        )}

        {card.id === "oven" && (
          <div className="space-y-5">
            <div className="rounded-lg bg-white/60 p-4">
              <h4 className="mb-3 font-serif font-semibold text-[#4a3728]">Dicas Essenciais</h4>
              <ul className="space-y-2">
                {card.tips?.map((tip, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[#6b5344]">
                    <span className="h-2 w-2 rounded-full bg-[#E30B5C]" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-3 rounded-lg bg-white/60 p-4">
              <ThermometerSun className="h-8 w-8 text-[#E30B5C]" />
              <div>
                <p className="font-serif font-semibold text-[#4a3728]">Temperatura Ideal: {card.temperature?.ideal}</p>
                <p className="text-xs text-[#6b5344]">{card.temperature?.note}</p>
              </div>
            </div>

            <div className="rounded-lg border-l-4 border-[#93C572] bg-white/60 p-4">
              <h4 className="mb-2 font-serif font-semibold text-[#93C572]">{card.feet?.title}</h4>
              <p className="mb-2 text-sm font-medium text-[#4a3728]">Para subir reto:</p>
              <ul className="mb-3 space-y-1">
                {card.feet?.requirements.map((req, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[#6b5344]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#93C572]" />
                    {req}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-[#E30B5C]">
                <span className="font-semibold">Erro comum:</span> {card.feet?.commonError}
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
