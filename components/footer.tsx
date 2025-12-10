import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">V</span>
            </div>
            <span className="font-semibold">Ma Vitrine</span>
          </div>
          <nav className="flex gap-6">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
              Accueil
            </Link>
            <Link href="/#produits" className="text-sm text-muted-foreground hover:text-foreground">
              Produits
            </Link>
            <Link href="/connexion" className="text-sm text-muted-foreground hover:text-foreground">
              Connexion
            </Link>
          </nav>
          <p className="text-sm text-muted-foreground">© 2025 Ma Vitrine. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
