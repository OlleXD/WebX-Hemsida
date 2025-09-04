import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, CheckCircle, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type FormData = {
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceType: string;
  budget: string;
  comments: string;
};

const initialFormData: FormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  serviceType: "",
  budget: "",
  comments: ""
};

const steps = [
  { id: 1, title: "Personlig information", fields: ["name", "company"] },
  { id: 2, title: "Kontaktuppgifter", fields: ["email", "phone"] },
  { id: 3, title: "Projektdetaljer", fields: ["serviceType", "budget"] },
  { id: 4, title: "Övriga kommentarer", fields: ["comments"] },
  { id: 5, title: "Sammanfattning", fields: [] }
];

export default function Contact() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showPrice, setShowPrice] = useState(false);
  const [currentPrice, setCurrentPrice] = useState(5000);
  const [showSavings, setShowSavings] = useState(false);
  const { toast } = useToast();

  const progress = currentStep === 1 ? 0 : ((currentStep - 1) / (steps.length - 1)) * 100;

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep = (step: number): boolean => {
    const stepFields = steps[step - 1].fields;
    return stepFields.every(field => formData[field as keyof FormData].trim() !== "");
  };

  const nextStep = () => {
    if (currentStep < steps.length && (currentStep === 4 || validateStep(currentStep))) {
      setCurrentStep(prev => prev + 1);
    } else if (currentStep < 4) {
      toast({
        title: "Fyll i alla fält",
        description: "Vänligen fyll i alla obligatoriska fält innan du fortsätter.",
        variant: "destructive"
      });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    // Simulate form submission
    setIsSubmitted(true);
    toast({
      title: "Tack för din förfrågan!",
      description: "Vi återkommer inom 24 timmar med ett förslag.",
    });
  };

  const handleShowPrice = () => {
    setShowPrice(true);
  };

  useEffect(() => {
    if (showPrice && currentPrice > 199) {
      const timeout = setTimeout(() => {
        const decrement = currentPrice > 1000 ? 100 : currentPrice > 500 ? 50 : 10;
        setCurrentPrice(prev => Math.max(199, prev - decrement));
      }, currentPrice > 500 ? 50 : currentPrice > 300 ? 100 : 200);
      
      return () => clearTimeout(timeout);
    } else if (showPrice && currentPrice === 199 && !showSavings) {
      const timeout = setTimeout(() => setShowSavings(true), 500);
      return () => clearTimeout(timeout);
    }
  }, [showPrice, currentPrice, showSavings]);

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="name" className="text-lg font-medium">Ditt namn *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="mt-2 h-14 text-lg"
                placeholder="För- och efternamn"
              />
            </div>
            <div>
              <Label htmlFor="company" className="text-lg font-medium">Företag *</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => handleInputChange("company", e.target.value)}
                className="mt-2 h-14 text-lg"
                placeholder="Företagets namn"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="email" className="text-lg font-medium">E-postadress *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="mt-2 h-14 text-lg"
                placeholder="din@epost.se"
              />
            </div>
            <div>
              <Label htmlFor="phone" className="text-lg font-medium">Telefonnummer *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="mt-2 h-14 text-lg"
                placeholder="070-123 45 67"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-lg font-medium">Vad behöver du hjälp med? *</Label>
              <Select onValueChange={(value) => handleInputChange("serviceType", value)}>
                <SelectTrigger className="mt-2 h-14 text-lg">
                  <SelectValue placeholder="Välj typ av projekt" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new-website">Ny hemsida</SelectItem>
                  <SelectItem value="redesign">Uppdatering av befintlig sida</SelectItem>
                  <SelectItem value="ecommerce">E-handel</SelectItem>
                  <SelectItem value="other">Annat</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-lg font-medium">Budgetintervall *</Label>
              <Select onValueChange={(value) => handleInputChange("budget", value)}>
                <SelectTrigger className="mt-2 h-14 text-lg">
                  <SelectValue placeholder="Välj budgetintervall" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="under-50k">Under 50 000 kr</SelectItem>
                  <SelectItem value="50k-100k">50 000 - 100 000 kr</SelectItem>
                  <SelectItem value="100k-200k">100 000 - 200 000 kr</SelectItem>
                  <SelectItem value="over-200k">Över 200 000 kr</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <Label htmlFor="comments" className="text-lg font-medium">Övriga kommentarer</Label>
            <Textarea
              id="comments"
              value={formData.comments}
              onChange={(e) => handleInputChange("comments", e.target.value)}
              className="mt-2 min-h-32 text-lg"
              placeholder="Berätta mer om ditt projekt, speciella önskemål eller frågor..."
            />
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-6">Sammanfattning av din förfrågan</h3>
            <div className="bg-purple-50 rounded-xl p-6 space-y-4">
              <div><strong>Namn:</strong> {formData.name}</div>
              <div><strong>Företag:</strong> {formData.company}</div>
              <div><strong>E-post:</strong> {formData.email}</div>
              <div><strong>Telefon:</strong> {formData.phone}</div>
              <div><strong>Projekttyp:</strong> {formData.serviceType}</div>
              <div><strong>Budget:</strong> {formData.budget}</div>
              {formData.comments && <div><strong>Kommentarer:</strong> {formData.comments}</div>}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 flex items-center justify-center">
        <div className="max-w-2xl mx-auto text-center p-8">
          {!showPrice && (
            <>
              <CheckCircle className="h-20 w-20 text-green-600 mx-auto mb-6" />
              <h1 className="text-4xl font-bold text-foreground mb-4">Tack för din förfrågan!</h1>
              <p className="text-xl text-muted-foreground mb-8">
                Vi har tagit emot dina uppgifter och återkommer inom 24 timmar med ett skräddarsytt förslag.
              </p>
            </>
          )}
          
          {!showPrice ? (
            <Button onClick={handleShowPrice} className="btn-hero">
              Se pris nu
            </Button>
          ) : (
            <div className="space-y-8">
              <div className="text-8xl font-bold text-green-600 mb-6">
                {currentPrice}kr
              </div>
              
              {showSavings && (
                <p className="text-2xl text-green-600 font-semibold animate-fade-in">
                  Grattis! Du har sparat 4800kr i jämförelse med andra sidor!
                </p>
              )}
              
              <Button onClick={() => window.location.href = '/'} className="btn-hero mt-8">
                Tillbaka till startsidan
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white border-b border-purple-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-purple-700">WebX</h1>
            <Button
              variant="ghost"
              onClick={() => window.location.href = '/'}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5 mr-2" />
              Avbryt
            </Button>
          </div>
        </div>
      </div>

      {/* Form content */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-soft border border-purple-100 p-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              {steps[currentStep - 1].title}
            </h2>
            <p className="text-muted-foreground mb-8">
              {currentStep === 5 
                ? "Kontrollera dina uppgifter innan du skickar förfrågan"
                : "Fyll i informationen nedan för att fortsätta"
              }
            </p>

            {renderStep()}

            {/* Progress bar */}
            <div className="mt-8 mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-purple-700">
                  Steg {currentStep} av {steps.length}
                </span>
                <span className="text-sm text-muted-foreground">
                  {Math.round(progress)}% klart
                </span>
              </div>
              <Progress value={progress} className="h-2 [&>div]:bg-green-600" />
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-between items-center mt-12">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Tillbaka
              </Button>

              {currentStep === steps.length ? (
                <Button onClick={handleSubmit} className="btn-hero">
                  Skicka förfrågan
                  <CheckCircle className="ml-2 h-5 w-5" />
                </Button>
              ) : (
                <Button onClick={nextStep} className="btn-hero">
                  Nästa
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}