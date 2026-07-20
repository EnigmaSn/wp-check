import Link from 'next/link';

export default function Page2() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8">
      <header className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Вторая страница</h1>
        <p className="text-muted-foreground">Это вторая страница</p>
      </header>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
      >
        Вернуться на главную страницу
      </Link>
    </div>
  );
}