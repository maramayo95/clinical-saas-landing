import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  const footerLinks = {
    producto: [
      { label: "Funcionalidades", href: "#funcionalidades" },
      { label: "Precios", href: "#precios" },
      { label: "Integraciones", href: "#integraciones" },
      { label: "Seguridad", href: "#seguridad" },
    ],
    recursos: [
      { label: "Blog", href: "#" },
      { label: "Guías", href: "#" },
      { label: "Centro de ayuda", href: "#" },
      { label: "API Docs", href: "#" },
    ],
    empresa: [
      { label: "Sobre nosotros", href: "#" },
      { label: "Contacto", href: "#contacto" },
      { label: "Carreras", href: "#" },
      { label: "Status", href: "#" },
    ],
    legal: [
      { label: "Términos de servicio", href: "#" },
      { label: "Política de privacidad", href: "#" },
      { label: "Cookies", href: "#" },
      { label: "GDPR", href: "#" },
    ],
  }

  return (
    <footer id="contacto" className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">C</span>
              </div>
              <span className="font-semibold text-lg text-foreground">ClinicFlow</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              La plataforma completa para gestionar tu práctica médica de forma profesional.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-sm text-foreground uppercase tracking-wide">Producto</h3>
            <ul className="space-y-2">
              {footerLinks.producto.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-sm text-foreground uppercase tracking-wide">Recursos</h3>
            <ul className="space-y-2">
              {footerLinks.recursos.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-sm text-foreground uppercase tracking-wide">Empresa</h3>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-sm text-foreground uppercase tracking-wide">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© 2025 ClinicFlow. Todos los derechos reservados.</p>
            <div className="text-sm text-muted-foreground">
              <span>Soporte: </span>
              <a href="mailto:soporte@clinicflow.com" className="text-primary hover:underline">
                soporte@clinicflow.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
