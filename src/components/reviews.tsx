
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Mariana Rojas",
    role: "Food Blogger",
    content: "Las empanadas de carne cortada a cuchillo son una obra de arte. La masa es crujiente y el relleno súper jugoso. ¡10/10!",
    avatar: "https://picsum.photos/seed/user1/100/100",
    rating: 5
  },
  {
    name: "Carlos Méndez",
    role: "Cliente Frecuente",
    content: "La 'Conejote Suprema' es masiva. No pude terminarla de una vez pero cada bocado valió la pena. Mi lugar favorito.",
    avatar: "https://picsum.photos/seed/user2/100/100",
    rating: 5
  },
  {
    name: "Sofía Ortega",
    role: "Vecina del Barrio",
    content: "Excelente servicio y la entrega a domicilio es rapidísima. Siempre llega todo caliente y bien presentado.",
    avatar: "https://picsum.photos/seed/user3/100/100",
    rating: 4
  }
];

export function Reviews() {
  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold">Nuestros Fanáticos</h2>
          <p className="text-muted-foreground">Lo que dicen los amantes de la buena comida sobre nosotros.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <Card key={i} className="border-none bg-secondary/50 shadow-none hover:shadow-xl transition-all duration-300 rounded-3xl">
              <CardContent className="pt-8 space-y-4">
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-lg italic text-foreground/80 leading-relaxed">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-primary/10">
                  <Avatar className="h-12 w-12 border-2 border-white shadow-md">
                    <AvatarImage src={t.avatar} />
                    <AvatarFallback>{t.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-sm">{t.name}</h4>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
