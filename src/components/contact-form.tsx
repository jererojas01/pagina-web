
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Send, MessageSquare } from "lucide-react";

export function ContactForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "¡Mensaje enviado!",
        description: "Te contactaremos a la brevedad. Gracias por escribirnos.",
      });
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contacto" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold">Cuéntanos qué te parece</h2>
            <p className="text-muted-foreground text-lg">
              ¿Tienes alguna duda o comentario? Queremos escucharte para seguir mejorando el sabor de Hamburguesería Conejote.
            </p>
            
            <div className="flex gap-4 items-center p-4 bg-white/50 rounded-2xl border border-primary/5">
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-sm">Email directo</p>
                <p className="text-muted-foreground">hola@conejotedelights.com</p>
              </div>
            </div>

            <div className="flex gap-4 items-center p-4 bg-white/50 rounded-2xl border border-primary/5">
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-sm">Redes Sociales</p>
                <p className="text-muted-foreground">@conejotedelights</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl space-y-6 border border-primary/5">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre Completo</Label>
              <Input id="name" placeholder="Tu nombre" required className="rounded-xl border-secondary" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Correo Electrónico</Label>
              <Input id="email" type="email" placeholder="tu@email.com" required className="rounded-xl border-secondary" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Tu Mensaje</Label>
              <Textarea id="message" placeholder="¿En qué podemos ayudarte?" required className="min-h-[120px] rounded-xl border-secondary" />
            </div>
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary/90 text-white h-12 rounded-xl text-lg font-bold shadow-lg shadow-primary/20"
            >
              {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
              {!isSubmitting && <Send className="ml-2 h-4 w-4" />}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
