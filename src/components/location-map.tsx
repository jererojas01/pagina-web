
"use client";

import { Card } from "@/components/ui/card";
import { MapPin, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LocationMap() {
  return (
    <section id="mapa" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-8 items-stretch">
          <div className="md:col-span-2 space-y-8 flex flex-col justify-center">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold">Visítanos</h2>
              <p className="text-muted-foreground">
                Estamos en el corazón de la ciudad, listos para recibirte con el mejor aroma a hamburguesas recién hechas.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-primary/10 p-3 rounded-xl text-primary shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold">Dirección</h4>
                  <p className="text-muted-foreground">Av. Conejito Saltarín 1234, Ciudad del Sabor</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-primary/10 p-3 rounded-xl text-primary shrink-0">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold">Horarios</h4>
                  <p className="text-muted-foreground">Lun - Jue: 12:00 - 23:00</p>
                  <p className="text-muted-foreground">Vie - Dom: 12:00 - 01:00</p>
                </div>
              </div>
            </div>

            <Button className="w-fit bg-primary hover:bg-primary/90 gap-2 h-12 px-8 rounded-full">
              <Navigation className="h-4 w-4" /> Cómo llegar
            </Button>
          </div>

          <Card className="md:col-span-3 h-[450px] overflow-hidden rounded-3xl relative border-none shadow-2xl">
             {/* Map Placeholder */}
            <div 
              className="absolute inset-0 bg-secondary flex items-center justify-center bg-cover bg-center"
              style={{ backgroundImage: "url('https://picsum.photos/seed/map-location/800/600')" }}
            >
              <div className="absolute inset-0 bg-black/20" />
              <div className="relative bg-white p-4 rounded-2xl shadow-2xl flex flex-col items-center gap-2 animate-bounce">
                <MapPin className="h-8 w-8 text-primary fill-primary/20" />
                <span className="font-bold text-sm">Conejote Delights</span>
              </div>
            </div>
            {/* Overlay Gradient */}
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black/20 to-transparent pointer-events-none" />
          </Card>
        </div>
      </div>
    </section>
  );
}
