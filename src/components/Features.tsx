import { Smartphone, Zap, Search, Shield } from "lucide-react";

const features = [
  {
    icon: Smartphone,
    title: "Mobiloptimerad",
    description: "Sidor som fungerar perfekt på alla enheter – från smartphone till desktop."
  },
  {
    icon: Zap,
    title: "Snabb leverans",
    description: "Vi bygger klart din sida snabbt och effektivt utan att kompromissa med kvaliteten."
  },
  {
    icon: Search,
    title: "SEO-vänlig",
    description: "Din hemsida blir lätt att hitta på Google med våra SEO-optimerade lösningar."
  },
  {
    icon: Shield,
    title: "Support & trygghet",
    description: "Vi finns kvar efter lansering med kontinuerlig support och underhåll."
  }
];

export const Features = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 via-white to-purple-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Varför välja WebX?
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="card-feature group"
              >
                <div className="w-16 h-16 mb-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-medium group-hover:shadow-glow transition-all duration-300">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};