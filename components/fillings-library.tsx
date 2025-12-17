"use client"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Droplet, Cookie, Cherry, Leaf } from "lucide-react"

const fillings = [
  {
    id: "ganache-limao",
    title: "Ganache Branco com Limão Siciliano",
    subtitle: "Ganaches que não umedecem",
    icon: Droplet,
    color: "bg-[#4a3728]",
    ingredients: ["Chocolate branco: 300 g", "Creme de leite: 90 g", "Raspas de limão siciliano"],
    instructions: "Emulsione o chocolate com o creme quente e as raspas. Gele por 12h antes de usar.",
    tip: "O segredo é usar menos creme para evitar umidade excessiva.",
  },
  {
    id: "ganache-pistache",
    title: "Ganache de Pistache",
    subtitle: "Sabor sofisticado",
    icon: Leaf,
    color: "bg-[#93C572]",
    ingredients: ["Chocolate branco: 250 g", "Creme de leite: 80 g", "Pasta de pistache pura: 60 g"],
    instructions: "Derreta o chocolate, adicione o creme quente e a pasta de pistache. Misture até homogêneo.",
    tip: "Use pasta de pistache pura, sem açúcar adicionado.",
  },
  {
    id: "caramelo",
    title: "Caramelo Salgado",
    subtitle: "Textura de bala mole",
    icon: Cookie,
    color: "bg-[#E30B5C]",
    ingredients: ["Açúcar: 200 g", "Creme quente: 120 g", "Manteiga: 60 g", "Flor de sal"],
    instructions:
      "Faça um caramelo seco com o açúcar. Adicione o creme quente aos poucos. Finalize com manteiga e flor de sal.",
    tip: "O caramelo deve atingir ponto de bala mole para não escorrer.",
  },
  {
    id: "geleia",
    title: "Geleia de Frutas Vermelhas",
    subtitle: "Cozimento rápido",
    icon: Cherry,
    color: "bg-[#c44569]",
    ingredients: ["Frutas vermelhas: 300 g", "Açúcar: 150 g", "Pectina: 8 g"],
    instructions: "Cozinhe as frutas com açúcar. Adicione pectina e cozinhe rapidamente até engrossar.",
    tip: "Cozimento rápido preserva a cor e o sabor das frutas.",
  },
]

export function FillingsLibrary() {
  return (
    <section className="mb-12">
      <h2 className="mb-2 text-center font-serif text-2xl font-semibold text-[#4a3728] sm:text-3xl">
        Recheios Perfeitos
      </h2>
      <p className="mb-6 text-center text-[#6b5344]">
        Princípio fundamental: recheio deve ter menos água que a casquinha
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {fillings.map((filling) => (
          <FillingCard key={filling.id} filling={filling} />
        ))}
      </div>
    </section>
  )
}

function FillingCard({ filling }: { filling: (typeof fillings)[0] }) {
  const Icon = filling.icon
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Card className="group cursor-pointer border-none bg-white/80 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <CardContent className="flex flex-col items-center p-6 text-center">
            <div
              className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full ${filling.color} transition-transform group-hover:scale-110`}
            >
              <Icon className="h-7 w-7 text-white" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#4a3728]">{filling.title}</h3>
            <p className="mt-1 text-xs text-[#6b5344]">{filling.subtitle}</p>
          </CardContent>
        </Card>
      </DialogTrigger>

      <DialogContent className="border-none bg-[#FFF0F5] sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 font-serif text-xl text-[#4a3728]">
            <div className={`flex h-10 w-10 items-center justify-center rounded-full ${filling.color}`}>
              <Icon className="h-5 w-5 text-white" />
            </div>
            {filling.title}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="rounded-lg bg-white/60 p-4">
            <h4 className="mb-2 font-serif font-semibold text-[#4a3728]">Ingredientes</h4>
            <ul className="space-y-1 text-sm text-[#6b5344]">
              {filling.ingredients.map((ing, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#E30B5C]" />
                  {ing}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 font-serif font-semibold text-[#4a3728]">Preparo</h4>
            <p className="text-sm leading-relaxed text-[#6b5344]">{filling.instructions}</p>
          </div>

          <div className="rounded-lg border-l-4 border-[#93C572] bg-white/60 p-3">
            <p className="text-sm text-[#4a3728]">
              <span className="font-semibold">Dica:</span> {filling.tip}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
