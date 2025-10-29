import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function Hero() {
  return (
    <section id="inicio" className="pt-32 pb-20 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Agenda inteligente y seguimiento clínico en un solo lugar
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
                Gestioná turnos, historia clínica y recordatorios automatizados sin planillas ni llamadas.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="font-semibold text-base">
                Probar gratis 14 días
              </Button>
              <Button size="lg" variant="outline" className="font-semibold text-base gap-2 bg-transparent">
                <Play size={18} />
                Ver demo en 2 min
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm text-muted-foreground">Sin tarjeta de crédito</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm text-muted-foreground">Configuración en 5 minutos</span>
              </div>
            </div>
          </div>

          {/* Mockup */}
          <div className="relative">
            <div className="relative bg-card border border-border rounded-2xl shadow-2xl overflow-hidden">
              <img src="/clinical-appointment-management-dashboard-with-cal.jpg" alt="ClinicFlow Dashboard" className="w-full h-auto" />
            </div>
            {/* Mobile mockup overlay */}
            <div className="absolute -bottom-8 -right-4 w-48 bg-card border border-border rounded-xl shadow-xl overflow-hidden hidden md:block">
              <img src="/mobile-app-showing-appointment-calendar.jpg" alt="ClinicFlow Mobile" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
