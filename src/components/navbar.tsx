
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Utensils, MapPin, Phone, Sparkles } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-full transition-transform group-hover:rotate-12">
            <Utensils className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-primary">
            CONEJOTE<span className="text-accent">.</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          <Button variant="ghost" asChild className="hover:text-primary">
            <Link href="#menu">Menu</Link>
          </Button>
          <Button variant="ghost" asChild className="hover:text-primary">
            <Link href="#promos">Promos</Link>
          </Button>
          <Button variant="ghost" asChild className="hover:text-primary">
            <Link href="#contacto">Contacto</Link>
          </Button>
          <Button variant="ghost" asChild className="hover:text-primary">
            <Link href="#mapa">Ubicación</Link>
          </Button>
          <Button variant="default" className="ml-2 shadow-lg hover:scale-105 transition-transform">
            Pedir Online
          </Button>
        </div>

        <div className="md:hidden">
          <Button variant="outline" size="icon">
            <Utensils className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
