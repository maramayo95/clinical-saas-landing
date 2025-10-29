import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function Demo() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Mirá ClinicFlow en acción</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Un recorrido rápido por las funcionalidades principales
            </p>
          </div>

          <div className="relative aspect-video bg-muted rounded-2xl overflow-hidden shadow-2xl border border-border">
            <img src="/video-thumbnail-showing-clinical-software-demo.jpg" alt="Demo video" className="w-full h-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <button className="w-20 h-20 bg-primary rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-xl">
                <Play className="w-8 h-8 text-primary-foreground ml-1" />
              </button>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button size="lg" variant="outline" className="font-semibold bg-transparent">
              Agendar una demo personalizada
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
