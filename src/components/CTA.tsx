import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
export const CTA = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section id="contact" className="py-24 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <Sparkles className="h-12 w-12 text-purple-200" />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Redo att ta nästa steg?
          </h2>
          
          <p className="text-xl md:text-2xl text-purple-100 mb-12 leading-relaxed">
            Låt oss skapa en hemsida som tar ditt företag framåt. 
            Berätta mer om dina behov så återkommer vi snabbt.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button onClick={() => window.location.href = '/templates'} size="lg" className="btn-hero bg-white hover:bg-purple-50 shadow-strong hover:shadow-glow group text-lg px-12 py-6 text-slate-50">
              Välj mall
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button onClick={() => window.location.href = '/contact'} size="lg" className="btn-hero bg-white hover:bg-purple-50 shadow-strong hover:shadow-glow group text-lg px-12 py-6 text-slate-50">
              Skapa unik sida
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
          
          <div className="mt-8 text-purple-200">
            <p className="text-lg font-medium">Kostnadsfri konsultation • Snabb respons • Professionell service</p>
          </div>
          
          {/* Process Steps */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Fyll i formuläret</h3>
                <p className="text-purple-200 text-sm">På 1 minut</p>
              </div>
              
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Få din prototyp</h3>
                <p className="text-purple-200 text-sm">Inom några dagar</p>
              </div>
              
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Godkänn eller be om ändringar</h3>
                <p className="text-purple-200 text-sm">Vi justerar tills det är perfekt</p>
              </div>
              
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 bg-green-600 rounded-full flex items-center justify-center group-hover:bg-green-700 transition-colors">
                  <span className="text-2xl font-bold text-white">✓</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Klart!</h3>
                <p className="text-purple-200 text-sm">Vi sätter upp alla nödvändiga funktioner</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};