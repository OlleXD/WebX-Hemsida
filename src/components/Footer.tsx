import { Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-purple-100 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-primary mb-4">WebX</h3>
            <p className="text-muted-foreground mb-4 max-w-md">
              Vi skapar professionella, mobilanpassade och snabba hemsidor som lyfter ditt företag till nästa nivå.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center text-muted-foreground">
                <Mail className="h-4 w-4 mr-2 text-primary" />
                info@webx.se
              </div>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Tjänster</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Hemsidor</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">E-handel</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">SEO</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Underhåll</a></li>
            </ul>
          </div>
          
          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Företag</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Om oss</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Portfolio</a></li>
              <li><a href="/contact" className="hover:text-primary transition-colors">Kontakt</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blogg</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-purple-100 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © 2024 WebX. Alla rättigheter förbehållna.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Integritetspolicy
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Användarvillkor
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};