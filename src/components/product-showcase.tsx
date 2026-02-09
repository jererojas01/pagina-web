
"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Plus } from "lucide-react";

const PRODUCTS = [
  {
    id: 1,
    name: "Conejote Suprema",
    category: "Hamburguesas",
    price: "$12.50",
    description: "Triple carne, cheddar, bacon y nuestra salsa secreta.",
    image: PlaceHolderImages.find(img => img.id === "classic-burger")?.imageUrl,
    promo: "Bestseller"
  },
  {
    id: 2,
    name: "Empanada Criolla",
    category: "Empanadas",
    price: "$2.50",
    description: "Carne cortada a cuchillo con huevo y aceitunas.",
    image: PlaceHolderImages.find(img => img.id === "beef-empanada")?.imageUrl,
    promo: "Clásica"
  },
  {
    id: 3,
    name: "Cheese Explosion",
    category: "Empanadas",
    price: "$2.20",
    description: "Tres tipos de quesos fundidos con cebolla caramelizada.",
    image: PlaceHolderImages.find(img => img.id === "cheese-empanada")?.imageUrl,
  },
  {
    id: 4,
    name: "Jalapeño Fury",
    category: "Hamburguesas",
    price: "$11.00",
    description: "Picante nivel experto con chiles frescos y mayonesa spicy.",
    image: PlaceHolderImages.find(img => img.id === "spicy-burger")?.imageUrl,
    promo: "Nuevo"
  },
  {
    id: 5,
    name: "Garden Delight",
    category: "Hamburguesas",
    price: "$10.50",
    description: "Medallón de lentejas y quinoa, palta y brotes frescos.",
    image: PlaceHolderImages.find(img => img.id === "veggie-burger")?.imageUrl,
  }
];

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState("Todos");
  const categories = ["Todos", "Hamburguesas", "Empanadas"];

  const filteredProducts = activeTab === "Todos" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeTab);

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl font-bold text-foreground">Nuestro Menú</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Seleccionamos los mejores ingredientes para que cada bocado sea una experiencia inolvidable.
          </p>
          
          <div className="flex justify-center gap-2 mt-8">
            {categories.map(cat => (
              <Button
                key={cat}
                variant={activeTab === cat ? "default" : "outline"}
                onClick={() => setActiveTab(cat)}
                className="rounded-full px-6"
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <Card key={product.id} className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={product.image || "https://picsum.photos/seed/food/600/400"}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  data-ai-hint="burger empanada"
                />
                {product.promo && (
                  <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground font-bold">
                    {product.promo}
                  </Badge>
                )}
              </div>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl font-bold">{product.name}</CardTitle>
                  <span className="text-primary font-bold text-lg">{product.price}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {product.description}
                </p>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-secondary hover:bg-primary hover:text-white text-foreground font-semibold">
                  <Plus className="mr-2 h-4 w-4" /> Agregar al Carrito
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
