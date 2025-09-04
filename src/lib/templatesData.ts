export interface Template {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  category: string;
}

export const templates: Template[] = [
  {
    id: "mall-1-modern-foretagssida",
    title: "Mall 1: Modern Företagssida",
    description: "En stilren och professionell mall, perfekt för startups och etablerade företag som vill ha en modern närvaro online.",
    image: "/src/assets/portfolio-1.jpg",
    link: "#",
    category: "Företag",
  },
  {
    id: "mall-2-e-handel",
    title: "Mall 2: E-handel",
    description: "En komplett lösning för att starta din onlinebutik. Fokus på användarvänlighet och konvertering.",
    image: "/src/assets/portfolio-2.jpg",
    link: "#",
    category: "E-handel",
  },
  {
    id: "mall-3-kreativ-portfolio",
    title: "Mall 3: Kreativ Portfolio",
    description: "Visa upp dina verk med denna visuellt drivna mall. Perfekt för fotografer, designers och konstnärer.",
    image: "/src/assets/portfolio-3.jpg",
    link: "#",
    category: "Portfolio",
  },
];
