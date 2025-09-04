import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { templates } from "@/lib/templatesData";
import { useNavigate } from "react-router-dom";

export const Templates = () => {
  const [filter, setFilter] = useState("Alla");
  const navigate = useNavigate();

  const filters = ["Alla", "Företag", "E-handel", "Portfolio"];

  const filteredTemplates = templates.filter(template => 
    filter === "Alla" || template.category === filter
  );

  const handleSelectTemplate = (templateId: string) => {
    navigate(`/order/${templateId}`);
  };

  return (
    <section id="templates" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-center gap-4 mb-12">
          {filters.map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              onClick={() => setFilter(f)}
              className="px-6 py-2"
            >
              {f}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((template) => (
            <Card key={template.id} className="overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-xl">
              <CardHeader className="p-0">
                <img src={template.image} alt={template.title} className="w-full h-60 object-cover" />
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-2xl font-bold mb-3">{template.title}</CardTitle>
                <p className="text-muted-foreground">{template.description}</p>
              </CardContent>
              <CardFooter className="p-6 bg-gray-50">
                <Button variant="outline" className="w-full group/btn" onClick={() => handleSelectTemplate(template.id)}>
                  Välj denna mall
                  <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
