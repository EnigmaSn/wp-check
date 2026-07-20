import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold">
          My Site
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Главная
          </Link>
          <Link href="/page2" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Страница 2
          </Link>
        </nav>
      </div>
    </header>
  );
}