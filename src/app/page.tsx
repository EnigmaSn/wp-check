import { WpApiClient } from '@/lib/wp/client';
import { WpPost } from '@/lib/wp/types';
import { PostCard } from '@/components/post-card';

// Используем SSR чтобы посты загружались при каждом запросе
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let posts: WpPost[] = [];
  let error: string | null = null;

  try {
    // Базовый URL для WordPress REST API (включая /wp-json)
    const wpUrl = process.env.WP_API_URL || 'http://localhost:8080/wp-json';
    const client = new WpApiClient(wpUrl);
    const response = await client.getPosts({ per_page: 10, orderby: 'date', order: 'desc' });
    
    // Debug - логируем ответ
    console.log('WP API response:', { data: response.data, total: response.total });
    
    if (Array.isArray(response.data)) {
      posts = response.data;
    } else {
      error = 'Неверный формат данных от WordPress API';
    }
  } catch (err) {
    error = `Ошибка запроса к WordPress: ${err instanceof Error ? err.message : String(err)}`;
    console.error('Error fetching posts:', err);
  }

  return (
    <div className="container max-w-6xl mx-auto px-4 py-12">
      <header className="text-center mb-12 space-y-4">
        <h1 className="text-4xl font-bold text-foreground">Блог</h1>
        <p className="text-muted-foreground text-lg">
          Последние записи из WordPress
        </p>
      </header>

      {error && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-center mb-8">
          <p className="text-destructive">{error}</p>
          <p className="text-sm text-muted-foreground mt-2">
            Убедитесь что WordPress запущен на{' '}
            <code className="bg-muted px-2 py-0.5 rounded">http://localhost:8080</code>
          </p>
        </div>
      )}

      {posts.length === 0 && !error && (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">Пока нет записей</p>
          <p className="text-sm text-muted-foreground mt-2">
            Создайте первую запись в{' '}
            <a href="http://localhost:8080/wp-admin/post-new.php" target="_blank" rel="noopener noreferrer" className="text-primary underline">
              админке WordPress
            </a>
          </p>
        </div>
      )}

      {posts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post: WpPost) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {/* Для разработки - показываем тестовые данные если API недоступен */}
      {posts.length === 0 && !error && (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { id: 1, title: { rendered: 'Пример поста #1' }, date: new Date().toISOString(), excerpt: { rendered: 'Это пример краткого описания первой записи...' }, _embedded: { author: [{ name: 'Администратор' }] } },
            { id: 2, title: { rendered: 'Пример поста #2' }, date: new Date(Date.now() - 86400000).toISOString(), excerpt: { rendered: 'Это пример краткого описания второй записи...' }, _embedded: { author: [{ name: 'Администратор' }] } },
            { id: 3, title: { rendered: 'Пример поста #3' }, date: new Date(Date.now() - 172800000).toISOString(), excerpt: { rendered: 'Это пример краткого описания третьей записи...' }, _embedded: { author: [{ name: 'Администратор' }] } },
          ].map((post: any) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}