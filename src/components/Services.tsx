import { Globe, Smartphone, Zap, Search } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Webbutveckling",
    description: "Moderna hemsidor byggda för prestanda"
  },
  {
    icon: Smartphone,
    title: "Mobilanpassning",
    description: "Perfekt funktion på alla enheter"
  },
  {
    icon: Zap,
    title: "Snabb leverans",
    description: "Från idé till färdig sajt på rekordtid"
  },
  {
    icon: Search,
    title: "SEO-optimering",
    description: "Syns bättre på Google och andra sökmotorer"
  }
];

export const Services = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Vad vi gör
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Vi hjälper företag att synas online med moderna hemsidor som kombinerar design, prestanda och enkelhet. 
            Alltid mobilanpassade, snabba och redo för framtiden.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="text-center group hover:scale-105 transition-all duration-300"
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center group-hover:shadow-medium transition-all duration-300">
                  <Icon className="h-10 w-10 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};