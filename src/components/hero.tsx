
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Star } from "lucide-react";

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-burger");

  return (
    <section className="relative w-full py-16 md:py-24 overflow-hidden bg-secondary">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/50 backdrop-blur-sm rounded-full border border-primary/20 text-primary font-semibold text-sm">
            <Star className="h-4 w-4 fill-primary" />
            <span>El sabor que salta a tu mesa</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-foreground">
            Las mejores <span className="text-primary italic">Hamburguesas</span> de la zona.
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg">
            Sabor auténtico, ingredientes frescos y las empanadas más crujientes que hayas probado jamás. Hamburguesería Conejote te espera.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button size="lg" className="h-12 px-8 text-lg bg-primary hover:bg-primary/90 shadow-xl group">
              Ver Menú
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-lg border-2 hover:bg-background">
              Nuestra Historia
            </Button>
          </div>
        </div>
        <div className="relative aspect-square md:aspect-auto md:h-[500px] group">
          <div className="absolute inset-0 bg-primary/10 rounded-3xl -rotate-3 scale-105 group-hover:rotate-0 transition-transform duration-500" />
          <div className="relative h-full w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src={heroImage?.imageUrl || "https://picsum.photos/seed/hero/800/800"}
              alt={heroImage?.description || "Burger"}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              priority
              data-ai-hint="burger hero"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl space-y-2 hidden md:block">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <p className="font-bold text-sm">"¡La mejor empanada de carne!"</p>
            <p className="text-xs text-muted-foreground">- Juan Pérez</p>
          </div>
        </div>
      </div>
    </section>
  );
}
