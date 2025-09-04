import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "react-router-dom";
import { templates, Template } from "@/lib/templatesData";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast } from "@/components/ui/use-toast";
import { Footer } from "@/components/Footer";

const formSchema = z.object({
  companyName: z.string().min(2, "Företagsnamn måste vara minst 2 tecken."),
  businessType: z.string().min(2, "Typ av företag måste vara minst 2 tecken."),
  businessDescription: z.string().min(10, "Beskrivningen måste vara minst 10 tecken."),
  extraOptions: z.string().optional(),
});

const TemplateOrderPage = () => {
  const { templateId } = useParams();
  const selectedTemplate = templates.find(t => t.id === templateId);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      businessType: "",
      businessDescription: "",
      extraOptions: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Beställning skickad!",
      description: "Tack för din beställning. Vi återkommer till dig inom kort.",
    });
    form.reset();
  }

  if (!selectedTemplate) {
    return (
      <div className="flex items-center justify-center h-screen text-center">
        <h1 className="text-2xl font-bold">Mallen kunde inte hittas</h1>
      </div>
    );
  }

  return (
    <>
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-4">Beställning av mall</h1>
            <p className="text-lg text-muted-foreground text-center mb-12">Fyll i informationen nedan för att anpassa din valda mall.</p>

            {/* Selected Template Display */}
            <Card className="mb-12 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3">
                <div className="md:col-span-1">
                  <img src={selectedTemplate.image} alt={selectedTemplate.title} className="w-full h-full object-cover" />
                </div>
                <div className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-2xl">{selectedTemplate.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{selectedTemplate.description}</p>
                  </CardContent>
                </div>
              </div>
            </Card>

            {/* Order Form */}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Företagets namn</FormLabel>
                      <FormControl>
                        <Input placeholder="T.ex. Företaget AB" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="businessType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Typ av företag</FormLabel>
                      <FormControl>
                        <Input placeholder="T.ex. Restaurang, Byggfirma, Konsult" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="businessDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Vad gör företaget?</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Beskriv kortfattat vad ert företag erbjuder..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="extraOptions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Extra tillval och önskemål</FormLabel>
                      <FormControl>
                        <Textarea placeholder="T.ex. 'Vi vill byta ut den blå färgen mot vår gröna profilfärg (#34a853)'" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" size="lg" className="w-full">Skicka beställning</Button>
              </form>
            </Form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default TemplateOrderPage;
