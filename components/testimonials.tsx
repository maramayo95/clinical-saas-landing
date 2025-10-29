import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Dra. María González",
      specialty: "Psicóloga",
      image: "/professional-woman-doctor.png",
      content: "Reduje el ausentismo de 35% a 8% en solo dos meses. Los recordatorios automáticos son increíbles.",
      rating: 5,
    },
    {
      name: "Dr. Carlos Méndez",
      specialty: "Odontólogo",
      image: "/professional-man-dentist.jpg",
      content: "Ahorro 12 horas semanales en tareas administrativas. Ahora puedo atender más pacientes.",
      rating: 5,
    },
    {
      name: "Lic. Ana Rodríguez",
      specialty: "Nutricionista",
      image: "/professional-nutritionist.png",
      content: "El seguimiento de tratamientos me permite dar un servicio mucho más personalizado y efectivo.",
      rating: 5,
    },
    {
      name: "Dr. Jorge Silva",
      specialty: "Kinesiólogo",
      image: "/professional-man-physiotherapist.jpg",
      content: "Mis pacientes valoran mucho el portal de autogestión. La experiencia mejoró notablemente.",
      rating: 5,
    },
    {
      name: "Dra. Laura Fernández",
      specialty: "Dermatóloga",
      image: "/professional-woman-dermatologist.png",
      content: "La historia clínica digital me da acceso instantáneo a toda la información que necesito.",
      rating: 5,
    },
    {
      name: "Dr. Martín López",
      specialty: "Clínica Médica",
      image: "/professional-man-doctor.png",
      content: "Escalamos de 2 a 8 profesionales sin problemas. El sistema crece con nosotros.",
      rating: 5,
    },
  ]

  const clinics = [
    "Centro Médico Salud",
    "Clínica Integral",
    "Consultorio Bienestar",
    "Policlínico Central",
    "Centro de Especialidades",
  ]

  return (
    <section id="testimonios" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
            Lo que dicen nuestros usuarios
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Profesionales de la salud que transformaron su práctica con ClinicFlow
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border">
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-3 pt-2">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-sm text-foreground">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.specialty}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Clinic logos carousel */}
        <div className="text-center space-y-6">
          <p className="text-sm text-muted-foreground uppercase tracking-wide">Confían en nosotros</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {clinics.map((clinic, index) => (
              <div key={index} className="text-lg font-semibold text-foreground">
                {clinic}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
