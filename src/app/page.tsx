
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { PromotionBanner } from "@/components/promotion-banner";
import { ProductShowcase } from "@/components/product-showcase";
import { AIRecommender } from "@/components/ai-recommender";
import { LocationMap } from "@/components/location-map";
import { Reviews } from "@/components/reviews";
import { ContactForm } from "@/components/contact-form";
import { Toaster } from "@/components/ui/toaster";
import { Utensils } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      <Hero />
      
      <PromotionBanner />
      
      <ProductShowcase />
      
      <AIRecommender />
      
      <Reviews />
      
      <LocationMap />
      
      <ContactForm />
      
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="bg-white p-1.5 rounded-full">
                  <Utensils className="h-5 w-5 text-primary" />
                </div>
                <span className="font-headline font-bold text-2xl">CONEJOTE.</span>
              </div>
              <p className="text-primary-foreground/70 text-sm">
                Sabor que salta a tu mesa desde 2015. El rincón favorito de los amantes de las hamburguesas y las empanadas caseras.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 uppercase text-xs tracking-widest">Navegación</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li><a href="#" className="hover:text-white transition-colors">Inicio</a></li>
                <li><a href="#menu" className="hover:text-white transition-colors">Menú</a></li>
                <li><a href="#promos" className="hover:text-white transition-colors">Promociones</a></li>
                <li><a href="#mapa" className="hover:text-white transition-colors">Ubicación</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 uppercase text-xs tracking-widest">Legal</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li><a href="#" className="hover:text-white transition-colors">Términos de Servicio</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Política de Cookies</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 uppercase text-xs tracking-widest">Boletín</h4>
              <p className="text-sm text-primary-foreground/70 mb-4">Recibe promos exclusivas directamente en tu email.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Tu email" 
                  className="bg-white/10 border-white/20 rounded-lg px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-white"
                />
                <button className="bg-white text-primary px-4 py-2 rounded-lg text-sm font-bold hover:bg-white/90 transition-colors">
                  OK
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center text-xs text-primary-foreground/50">
            <p>© {new Date().getFullYear()} Hamburguesería Conejote. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
      
      <Toaster />
    </main>
  );
}
