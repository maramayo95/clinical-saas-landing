import { Card, CardContent } from "@/components/ui/card"
import { TrendingDown, Clock, Heart, Rocket } from "lucide-react"

export function Benefits() {
  const benefits = [
    {
      icon: TrendingDown,
      title: "Reducí ausentismo hasta 70%",
      description: "Recordatorios automáticos multi-canal que garantizan que tus pacientes no olviden sus turnos",
      stat: "70%",
      statLabel: "menos ausencias",
    },
    {
      icon: Clock,
      title: "Ahorrá 15 horas semanales",
      description: "Automatizá confirmaciones, reprogramaciones y tareas administrativas repetitivas",
      stat: "15hs",
      statLabel: "ahorradas/semana",
    },
    {
      icon: Heart,
      title: "Mejor experiencia del paciente",
      description: "Portal de autogestión, recordatorios oportunos y acceso a su información médica",
      stat: "95%",
      statLabel: "satisfacción",
    },
    {
      icon: Rocket,
      title: "Escalá sin fricción",
      description: "Agregá profesionales, sedes y servicios sin cambiar tu forma de trabajar",
      stat: "∞",
      statLabel: "crecimiento",
    },
  ]

  return (
    <section id="beneficios" className="py-20 px-4 bg-primary/5">
      <div className="container mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
            Beneficios que transforman tu práctica
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Resultados medibles desde el primer mes de uso
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-border bg-card hover:shadow-xl transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <benefit.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg text-foreground">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                </div>
                <div className="pt-2 border-t border-border">
                  <div className="text-3xl font-bold text-primary">{benefit.stat}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">{benefit.statLabel}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
