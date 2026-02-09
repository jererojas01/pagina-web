
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, ChefHat, Heart, Zap } from "lucide-react";

export function AIRecommender() {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<string | null>(null);

  const handleRecommend = () => {
    setLoading(true);
    // Simulating AI Flow call
    setTimeout(() => {
      const options = [
        "¡Tu match ideal hoy es la 'Conejote Suprema' con una Empanada Criolla extra picante!",
        "Basado en el clima fresco, te sugerimos una 'Jalapeño Fury' para entrar en calor.",
        "Para un almuerzo ligero pero sabroso, prueba nuestro combo de 3 Empanadas de Queso y Cebolla.",
        "¡El chef recomienda hoy la 'Garden Delight' con papas rústicas!"
      ];
      setRecommendation(options[Math.floor(Math.random() * options.length)]);
      setLoading(false);
    }, 1500);
  };

  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4 max-w-4xl">
        <Card className="border-2 border-primary/20 shadow-2xl bg-white overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles className="h-32 w-32 text-primary" />
          </div>
          <CardHeader className="text-center relative">
            <div className="mx-auto bg-primary w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-lg">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold">¿No sabes qué elegir?</CardTitle>
            <CardDescription className="text-lg">
              Nuestro Conejo-Chef IA analiza tus gustos y te recomienda el pedido perfecto.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-8 pb-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              <Button variant="outline" className="h-20 flex-col gap-1 border-dashed">
                <Heart className="h-5 w-5 text-primary" />
                <span>Favoritos</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-1 border-dashed">
                <ChefHat className="h-5 w-5 text-primary" />
                <span>Lo más nuevo</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-1 border-dashed">
                <Zap className="h-5 w-5 text-primary" />
                <span>Rápido</span>
              </Button>
            </div>

            <Button 
              size="lg" 
              onClick={handleRecommend} 
              disabled={loading}
              className="bg-primary hover:bg-primary/90 text-white px-10 h-14 rounded-full text-lg shadow-xl"
            >
              {loading ? "Analizando sabores..." : "¡Obtener Recomendación IA!"}
            </Button>

            {recommendation && (
              <div className="w-full p-6 bg-secondary/30 rounded-2xl border border-primary/10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <p className="text-xl text-center font-medium italic text-foreground">
                  "{recommendation}"
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
