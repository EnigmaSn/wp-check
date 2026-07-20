import { WpPost } from '@/lib/wp/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { formatDistanceToNow } from 'date-fns';
import { ru } from 'date-fns/locale';

interface PostCardProps {
  post: WpPost;
}

export function PostCard({ post }: PostCardProps) {
  const author = post._embedded?.author?.[0];
  const dateAgo = formatDistanceToNow(new Date(post.date), { addSuffix: true, locale: ru });

  // Ограничиваем excerpt до 150 символов
  const plainExcerpt = post.excerpt.rendered.replace(/<[^>]*>/g, '').trim();
  const truncatedExcerpt = plainExcerpt.length > 150
    ? plainExcerpt.substring(0, 150) + '...'
    : plainExcerpt;

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
      {/* Featured Image */}
      {post._embedded?.['wp:featuredmedia']?.[0] && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={post._embedded['wp:featuredmedia'][0].source_url}
            alt={post._embedded['wp:featuredmedia'][0].alt_text || post.title.rendered}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      <CardContent className="p-4 flex-1">
        {/* Title */}
        <h2 className="text-xl font-semibold mb-2 line-clamp-2">
          <a
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
        </h2>

        {/* Date */}
        <p className="text-sm text-muted-foreground mb-3">
          {dateAgo}
        </p>

        {/* Excerpt */}
        <p className="text-muted-foreground text-sm line-clamp-3">
          {truncatedExcerpt}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        {/* Author */}
        {author && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium text-primary">
              {author.name.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm text-muted-foreground">{author.name}</span>
          </div>
        )}

        {/* Read More Link */}
        <a
          href={post.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-primary hover:underline font-medium"
        >
          Читать далее →
        </a>
      </CardFooter>
    </Card>
  );
}