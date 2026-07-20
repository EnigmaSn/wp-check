import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-muted/25">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} My Site. Все права защищены.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Главная
            </Link>
            <Link href="/page2" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Страница 2
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}