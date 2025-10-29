import { Card, CardContent } from "@/components/ui/card"
import { AlertCircle, Calendar, FileX, BellOff, Clock } from "lucide-react"

export function Problems() {
  const problems = [
    {
      icon: BellOff,
      title: "Alto ausentismo",
      description: "Hasta 30% de pacientes no asisten por falta de recordatorios",
      metric: "-30% ingresos",
    },
    {
      icon: Calendar,
      title: "Doble reserva",
      description: "Turnos superpuestos por gestión manual con planillas",
      metric: "Conflictos diarios",
    },
    {
      icon: FileX,
      title: "Pérdida de historial",
      description: "Información dispersa en papeles y archivos sin organizar",
      metric: "Riesgo legal",
    },
    {
      icon: AlertCircle,
      title: "Sin recordatorios",
      description: "Llamadas manuales que consumen tiempo y no garantizan llegada",
      metric: "2-3 hs/día",
    },
    {
      icon: Clock,
      title: "Tareas repetitivas",
      description: "Confirmaciones, reprogramaciones y consultas administrativas",
      metric: "40% del tiempo",
    },
  ]

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Problemas que resolvemos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Dejá atrás las ineficiencias que afectan tu práctica y la experiencia de tus pacientes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {problems.map((problem, index) => (
            <Card key={index} className="border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <problem.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg text-foreground">{problem.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{problem.description}</p>
                </div>
                <div className="pt-2">
                  <span className="inline-block px-3 py-1 bg-destructive/10 text-destructive text-xs font-medium rounded-full">
                    {problem.metric}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
