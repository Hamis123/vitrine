"use client"

import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 md:py-32">
      <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-5" />
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-sm backdrop-blur">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Nouvelle collection disponible</span>
          </div>
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight md:text-6xl">
            Découvrez notre <span className="text-primary">sélection exclusive</span> de produits
          </h1>
          <p className="mb-8 text-pretty text-lg text-muted-foreground md:text-xl">
            Des articles de qualité soigneusement sélectionnés pour vous. Profitez de nos offres exceptionnelles et
            faites-vous plaisir.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/#produits">
              <Button size="lg" className="gap-2">
                Voir les produits
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/connexion">
              <Button size="lg" variant="outline">
                Créer un compte
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
