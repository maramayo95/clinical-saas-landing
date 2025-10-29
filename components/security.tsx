import { Card, CardContent } from "@/components/ui/card"
import { Lock, Database, Shield, FileCheck } from "lucide-react"

export function Security() {
  const securityFeatures = [
    {
      icon: Lock,
      title: "Encriptación de extremo a extremo",
      description: "Todos los datos se transmiten y almacenan con encriptación AES-256",
    },
    {
      icon: Database,
      title: "Backups automáticos diarios",
      description: "Respaldo continuo con alta disponibilidad y recuperación ante desastres",
    },
    {
      icon: Shield,
      title: "Control de accesos y 2FA",
      description: "Autenticación de dos factores y logs de auditoría completos",
    },
    {
      icon: FileCheck,
      title: "Cumplimiento normativo",
      description: "Cumplimos con regulaciones locales de protección de datos de salud",
    },
  ]

  return (
    <section id="seguridad" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Seguridad y cumplimiento</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            La información de tus pacientes protegida con los más altos estándares
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-8">
          {securityFeatures.map((feature, index) => (
            <Card key={index} className="border-border">
              <CardContent className="p-6 space-y-4 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-base text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center space-y-4">
          <p className="text-sm text-muted-foreground">
            Consultá nuestra{" "}
            <a href="#" className="text-primary hover:underline">
              Política de Privacidad
            </a>{" "}
            y{" "}
            <a href="#" className="text-primary hover:underline">
              Términos de Servicio
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
