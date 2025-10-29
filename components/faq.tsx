import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQ() {
  const faqs = [
    {
      question: "¿Cómo funcionan los cobros?",
      answer:
        "Facturamos mensualmente según el plan elegido. Podés pagar con tarjeta de crédito, débito o transferencia bancaria. No hay costos ocultos ni cargos adicionales.",
    },
    {
      question: "¿Qué tan segura es la información de mis pacientes?",
      answer:
        "Utilizamos encriptación de grado bancario (AES-256) tanto en tránsito como en reposo. Realizamos backups diarios automáticos y cumplimos con todas las regulaciones locales de protección de datos de salud. Además, implementamos autenticación de dos factores y logs de auditoría completos.",
    },
    {
      question: "¿Puedo migrar mis datos desde otro sistema?",
      answer:
        "Sí, ofrecemos asistencia gratuita para migrar tus datos desde planillas de Excel, otros sistemas o archivos. Nuestro equipo te guía en todo el proceso para que la transición sea simple y sin pérdida de información.",
    },
    {
      question: "¿Puedo cancelar en cualquier momento?",
      answer:
        "Absolutamente. No hay contratos de permanencia. Podés cancelar tu suscripción en cualquier momento desde tu panel de administración. Mantendrás acceso hasta el final del período facturado.",
    },
    {
      question: "¿Qué tipo de soporte ofrecen?",
      answer:
        "Todos los planes incluyen soporte por email con respuesta en menos de 24 horas. Los planes Equipo y Clínica tienen soporte prioritario. El plan Clínica incluye soporte 24/7 y un account manager dedicado.",
    },
    {
      question: "¿Necesito instalar algo?",
      answer:
        "No, ClinicFlow es 100% web. Solo necesitás un navegador moderno y conexión a internet. Funciona en computadoras, tablets y celulares sin necesidad de instalar aplicaciones.",
    },
    {
      question: "¿Puedo personalizar los campos de la historia clínica?",
      answer:
        "Sí, podés agregar campos personalizados según tu especialidad. También podés crear plantillas de notas y formularios específicos para tu práctica.",
    },
    {
      question: "¿Los recordatorios tienen costo adicional?",
      answer:
        "Los recordatorios por email están incluidos sin límite. Los recordatorios por WhatsApp y SMS tienen un costo mínimo por mensaje que se factura según uso real.",
    },
  ]

  return (
    <section id="faq" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Preguntas frecuentes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Respondemos las dudas más comunes sobre ClinicFlow
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg px-6"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
