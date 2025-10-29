import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Bell, FileText, TrendingUp, FileCheck, CreditCard, Users, BarChart3, Shield } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Calendar,
      title: "Agenda online multi-profesional",
      description: "Gestión de turnos para múltiples profesionales y sedes con disponibilidad en tiempo real",
    },
    {
      icon: Bell,
      title: "Recordatorios automáticos",
      description: "Notificaciones por WhatsApp, SMS y Email que reducen el ausentismo hasta 70%",
    },
    {
      icon: FileText,
      title: "Historia clínica digital",
      description: "Ficha completa con campos personalizables según tu especialidad",
    },
    {
      icon: TrendingUp,
      title: "Seguimiento de tratamientos",
      description: "Registro de evolución y planes terapéuticos con alertas de seguimiento",
    },
    {
      icon: FileCheck,
      title: "Consentimientos digitales",
      description: "Firma electrónica y almacenamiento seguro de documentos y archivos adjuntos",
    },
    {
      icon: CreditCard,
      title: "Pagos y facturación",
      description: "Cobros online integrados y facturación básica para simplificar la administración",
    },
    {
      icon: Users,
      title: "Portal del paciente",
      description: "Autogestión de turnos, acceso a historia clínica y comunicación directa",
    },
    {
      icon: BarChart3,
      title: "Reportes inteligentes",
      description: "Análisis de asistencia, ingresos, NPS y métricas clave de tu práctica",
    },
    {
      icon: Shield,
      title: "Control de accesos",
      description: "Perfiles y permisos personalizados para tu equipo con trazabilidad completa",
    },
  ]

  return (
    <section id="funcionalidades" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Funcionalidades clave</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Todo lo que necesitás para gestionar tu práctica de forma profesional
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
