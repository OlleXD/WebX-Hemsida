import { Hero } from "@/components/Hero";
import { Templates } from "@/components/Templates";
import { Footer } from "@/components/Footer";

const TemplatesPage = () => {
  return (
    <>
      <Hero 
        showButtons={false} 
        title="Välj bland våra färdiga mallar"
        subtitle="Starta snabbt med en professionellt designad mall. Varje design är fullt anpassningsbar för att matcha ditt varumärke."
        size="small"
      />
      <Templates />
      <Footer />
    </>
  );
};

export default TemplatesPage;
