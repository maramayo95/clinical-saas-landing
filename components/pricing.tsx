import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

export function Pricing() {
  const plans = [
    {
      name: "Solo",
      price: "$29",
      period: "/mes",
      description: "Para profesionales independientes",
      features: [
        "1 profesional",
        "Hasta 200 turnos/mes",
        "Agenda online",
        "Recordatorios automáticos",
        "Historia clínica básica",
        "Portal del paciente",
        "Soporte por email",
      ],
      cta: "Probar gratis",
      highlighted: false,
    },
    {
      name: "Equipo",
      price: "$79",
      period: "/mes",
      description: "Para equipos y consultorios",
      features: [
        "Hasta 5 profesionales",
        "Turnos ilimitados",
        "Todo de Solo +",
        "Multi-sede",
        "Reportes avanzados",
        "Integraciones premium",
        "Soporte prioritario",
      ],
      cta: "Probar gratis",
      highlighted: true,
    },
    {
      name: "Clínica",
      price: "$199",
      period: "/mes",
      description: "Para clínicas y centros médicos",
      features: [
        "Profesionales ilimitados",
        "Todo de Equipo +",
        "API REST completa",
        "Onboarding personalizado",
        "Capacitación del equipo",
        "Soporte 24/7",
        "Account manager dedicado",
      ],
      cta: "Probar gratis",
      highlighted: false,
    },
  ]

  return (
    <section id="precios" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Planes y precios</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Elegí el plan que mejor se adapte a tu práctica. Todos incluyen 14 días de prueba gratis.
          </p>
          <p className="text-sm text-muted-foreground">Sin tarjeta de crédito requerida • Cancelá cuando quieras</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`border-border ${plan.highlighted ? "ring-2 ring-primary shadow-xl scale-105" : ""}`}
            >
              <CardHeader className="text-center pb-8">
                {plan.highlighted && (
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                      Más popular
                    </span>
                  </div>
                )}
                <CardTitle className="text-2xl font-bold text-foreground">{plan.name}</CardTitle>
                <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full font-semibold" variant={plan.highlighted ? "default" : "outline"} size="lg">
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
