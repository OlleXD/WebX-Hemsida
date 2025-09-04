import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

interface HeroProps {
  showButtons?: boolean;
  title?: React.ReactNode;
  subtitle?: string;
  size?: 'full' | 'small';
}

export const Hero = ({ 
  showButtons = true, 
  title = (
    <>
      Vi bygger hemsidor som{" "}
      <span className="bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent">
        lyfter ditt företag
      </span>
    </>
  ),
  subtitle = "WebX skapar professionella, mobilanpassade och snabba hemsidor – skräddarsydda för ditt företag.",
  size = 'full'
}: HeroProps) => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const sectionHeight = size === 'full' ? 'min-h-screen' : 'min-h-[50vh]';

  return (
    <section className={`relative ${sectionHeight} flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-50 overflow-hidden`}>
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 animate-fade-in">
            {title}
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up">
            {subtitle}
          </p>
          
          {showButtons && (
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-scale-in">
              <Button 
                onClick={scrollToContact}
                className="btn-hero glow-on-hover group"
                size="lg"
              >
                Kom igång
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                onClick={scrollToPortfolio}
                variant="outline"
                className="btn-hero-outline group"
                size="lg"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Se vår portfolio
              </Button>
            </div>
          )}
        </div>
      </div>
      
      {/* Subtle scroll indicator */}
      {size === 'full' && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-purple-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-purple-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      )}
    </section>
  );
};