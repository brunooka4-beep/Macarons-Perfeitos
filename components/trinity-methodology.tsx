"use client"
import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Utensils, ThermometerSun, Droplets, ArrowRight, Users } from "lucide-react"

const methods = [
  {
    id: "french",
    title: "Método Francês",
    subtitle: "Merengue Frio",
    tag: "Iniciante",
    stability: "Baixa",
    icon: Utensils,
    description: "Claras cruas batidas com açúcar refinado. Método mais simples e mais sensível à umidade.",
    idealFor: "Treino e consumo rápido",
    when: ["Clima seco", "Para aprender macaronage", "Produção doméstica sem venda"],
    recipe: {
      yield: "30 casquinhas",
      ingredients: [
        "Farinha de amêndoas: 125 g",
        "Açúcar de confeiteiro: 125 g",
        "Claras envelhecidas: 100 g",
        "Açúcar refinado: 100 g",
      ],
      steps: [
        "Bata claras até espuma.",
        "Adicione açúcar aos poucos até merengue firme e brilhante.",
        "Incorpore secos peneirados.",
      ],
      macaronage: "Massa cai da espátula formando uma fita contínua. Desaparece na superfície em 20–30 segundos.",
    },
    pros: ["Fácil de fazer", "Rápido", "Menos equipamentos", "Textura aerada"],
    cons: ["Instável", "Racha com facilidade", "Sensível à umidade"],
    color: "bg-[#E30B5C]",
  },
  {
    id: "swiss",
    title: "Método Suíço",
    subtitle: "Merengue em Banho-Maria",
    tag: "Intermediário",
    stability: "Média",
    icon: Droplets,
    description: "Claras e açúcar aquecidos a 70°C antes de bater. Estrutura mais firme.",
    idealFor: "Produção pequena para venda local",
    when: ["Dias levemente úmidos", "Produção pequena para venda local"],
    recipe: {
      yield: "30 casquinhas",
      ingredients: [
        "Farinha de amêndoas: 125 g",
        "Açúcar de confeiteiro: 125 g",
        "Claras: 100 g",
        "Açúcar refinado: 100 g",
      ],
      steps: ["Leve claras + açúcar ao banho-maria até 70°C.", "Bata até merengue firme e frio.", "Incorpore secos."],
      macaronage: "Fita mais consistente. Some em 30–40 segundos.",
    },
    pros: ["Mais estável que o francês", "Equilíbrio perfeito", "Bom para iniciantes"],
    cons: ["Exige termômetro", "Processo mais longo", "Temperatura crítica"],
    color: "bg-[#93C572]",
  },
  {
    id: "italian",
    title: "Método Italiano",
    subtitle: "Calda 118°C",
    tag: "Profissional",
    stability: "Alta",
    icon: ThermometerSun,
    description: "Merengue quente feito com calda de açúcar. Método profissional para máxima estabilidade.",
    idealFor: "Venda e transporte",
    when: ["Alta umidade", "Produção para venda", "Transporte e estoque"],
    recipe: {
      yield: "30 casquinhas",
      ingredients: [
        "Farinha de amêndoas: 150 g",
        "Açúcar de confeiteiro: 150 g",
        "Claras A: 55 g",
        "Claras B: 55 g",
        "Açúcar refinado: 150 g",
        "Água: 40 g",
      ],
      steps: [
        "Misture secos + claras A (pasta).",
        "Cozinhe açúcar + água a 118°C.",
        "Bata claras B e despeje calda em fio.",
        "Incorpore merengue à pasta.",
      ],
      macaronage: "Massa mais elástica. Fita some em 40–50 segundos.",
    },
    pros: ["Máxima estabilidade", "Cascas perfeitas", "Resistente ao clima"],
    cons: ["Mais técnico", "Requer termômetro", "Calda pode cristalizar"],
    color: "bg-[#E30B5C]",
  },
]

export function TrinityMethodology() {
  return (
    <section className="mb-12">
      <h2 className="mb-2 text-center font-serif text-2xl font-semibold text-[#4a3728] sm:text-3xl">
        As 3 Técnicas Fundamentais
      </h2>
      <p className="mb-6 text-center text-[#6b5344]">Escolha a técnica ideal para seu nível e ambiente</p>
      <TooltipProvider delayDuration={200}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {methods.map((method) => (
            <MethodCard key={method.id} method={method} />
          ))}
        </div>
      </TooltipProvider>
    </section>
  )
}

function MethodCard({ method }: { method: (typeof methods)[0] }) {
  const Icon = method.icon
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Card className="group cursor-pointer border-none bg-white/80 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <CardHeader className="pb-2">
              <div className="mb-3 flex items-center justify-between">
                <Badge className={`${method.color} text-white`}>{method.tag}</Badge>
                <span className="text-xs text-[#6b5344]">Estabilidade: {method.stability}</span>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F0E6] transition-colors group-hover:bg-[#93C572]/20">
                <Icon className="h-8 w-8 text-[#4a3728]" />
              </div>
            </CardHeader>
            <CardContent className="pb-2">
              <h3 className="mb-1 font-serif text-xl font-semibold text-[#4a3728]">{method.title}</h3>
              <p className="mb-2 text-xs font-medium text-[#93C572]">{method.subtitle}</p>
              <p className="text-sm leading-relaxed text-[#6b5344]">{method.description}</p>
              <p className="mt-2 text-xs text-[#E30B5C]">Ideal para: {method.idealFor}</p>
            </CardContent>
            <CardFooter>
              <DialogTrigger asChild>
                <Button className="w-full bg-[#4a3728] text-white hover:bg-[#3a2a1d]" variant="default">
                  Ver Receita Completa
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </DialogTrigger>
            </CardFooter>
          </Card>
        </TooltipTrigger>
        <TooltipContent side="top" className="w-72 border-none bg-white p-4 shadow-xl">
          <div className="space-y-3">
            <div>
              <h4 className="mb-1 font-semibold text-[#93C572]">Vantagens</h4>
              <ul className="space-y-1 text-sm text-[#4a3728]">
                {method.pros.map((pro, i) => (
                  <li key={i}>• {pro}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-1 font-semibold text-[#E30B5C]">Desafios</h4>
              <ul className="space-y-1 text-sm text-[#4a3728]">
                {method.cons.map((con, i) => (
                  <li key={i}>• {con}</li>
                ))}
              </ul>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>

      <DialogContent className="max-h-[90vh] overflow-y-auto border-none bg-[#FFF0F5] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 font-serif text-2xl text-[#4a3728]">
            <div className={`flex h-10 w-10 items-center justify-center rounded-full ${method.color}`}>
              <Icon className="h-5 w-5 text-white" />
            </div>
            {method.title}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="flex items-center gap-4 text-sm text-[#6b5344]">
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {method.recipe.yield}
            </span>
            <Badge className={`${method.color} text-white`}>{method.tag}</Badge>
          </div>

          <div>
            <h4 className="mb-2 font-serif text-lg font-semibold text-[#4a3728]">Quando usar:</h4>
            <ul className="space-y-1 text-sm text-[#6b5344]">
              {method.when.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#93C572]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg bg-white/60 p-4">
            <h4 className="mb-3 font-serif text-lg font-semibold text-[#4a3728]">Ingredientes</h4>
            <ul className="space-y-2 text-sm text-[#6b5344]">
              {method.recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#E30B5C]" />
                  {ing}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-serif text-lg font-semibold text-[#4a3728]">Modo Técnico</h4>
            <ol className="space-y-3">
              {method.recipe.steps.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-[#6b5344]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#93C572] text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-lg border-l-4 border-[#E30B5C] bg-white/60 p-4">
            <h4 className="mb-2 font-serif font-semibold text-[#E30B5C]">Ponto da Fita (Macaronage)</h4>
            <p className="text-sm text-[#6b5344]">{method.recipe.macaronage}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
