import { Button } from "@/components/ui/button"

export function FinalCTA() {
  return (
    <section className="py-20 px-4 bg-primary">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground text-balance">
            Empezá hoy y reducí el ausentismo
          </h2>
          <p className="text-lg text-primary-foreground/90 text-pretty">
            Probá ClinicFlow gratis durante 14 días. Sin tarjeta de crédito. Configuración en minutos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" variant="secondary" className="font-semibold text-base">
              Crear mi cuenta
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-semibold text-base bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10"
            >
              Hablar con ventas
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
