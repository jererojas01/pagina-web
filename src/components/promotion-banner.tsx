
"use client";

import { Badge } from "@/components/ui/badge";
import { Zap, Ticket } from "lucide-react";

export function PromotionBanner() {
  return (
    <div id="promos" className="bg-accent py-3 overflow-hidden relative">
      <div className="flex whitespace-nowrap animate-marquee">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="flex items-center gap-6 mx-4">
            <span className="flex items-center gap-2 font-bold text-accent-foreground uppercase tracking-widest text-sm">
              <Zap className="h-4 w-4 fill-current" />
              Combo Conejote 2x1 Martes
            </span>
            <span className="w-2 h-2 rounded-full bg-accent-foreground/20" />
            <span className="flex items-center gap-2 font-bold text-accent-foreground uppercase tracking-widest text-sm">
              <Ticket className="h-4 w-4" />
              10% OFF con el código: SALTO10
            </span>
            <span className="w-2 h-2 rounded-full bg-accent-foreground/20" />
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </div>
  );
}
