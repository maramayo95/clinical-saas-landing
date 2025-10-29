import { Card, CardContent } from "@/components/ui/card"
import { CalendarIcon, CreditCard, MessageSquare, FileSpreadsheet } from "lucide-react"

export function Integrations() {
  const integrations = [
    {
      icon: CalendarIcon,
      title: "Calendarios",
      description: "Sincronización bidireccional con Google Calendar y Outlook",
    },
    {
      icon: CreditCard,
      title: "Pagos online",
      description: "Integración con pasarelas de pago locales y procesadores",
    },
    {
      icon: MessageSquare,
      title: "Mensajería",
      description: "WhatsApp Business API, SMS y Email automatizados",
    },
    {
      icon: FileSpreadsheet,
      title: "Exportación y API",
      description: "Exportá datos a CSV/Excel o integrá con API REST",
    },
  ]

  return (
    <section id="integraciones" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Integraciones</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Conectá ClinicFlow con las herramientas que ya usás
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {integrations.map((integration, index) => (
            <Card key={index} className="border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-6 space-y-4 text-center">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto">
                  <integration.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-base text-foreground">{integration.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{integration.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
