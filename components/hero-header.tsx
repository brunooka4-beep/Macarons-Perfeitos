import { Badge } from "@/components/ui/badge"
import { Award } from "lucide-react"

export function HeroHeader() {
  return (
    <header className="mb-12 text-center">
      <div className="mb-4 flex items-center justify-center gap-2">
        <Badge className="bg-[#93C572] text-white hover:bg-[#7eb35e]">
          <Award className="mr-1 h-3 w-3" />
          Aluno Master
        </Badge>
      </div>
      <h1 className="font-serif text-4xl font-bold tracking-tight text-[#4a3728] sm:text-5xl lg:text-6xl text-balance">
        O Laboratório do Macaron Perfeito
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-[#6b5344] text-pretty">
        Domine as 3 Técnicas Mundiais e nunca mais perca uma fornada.
      </p>
    </header>
  )
}
