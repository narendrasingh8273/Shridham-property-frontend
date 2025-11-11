import { Link } from 'wouter';
import { Calendar, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Blog } from '@/data/types';

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all group" data-testid={`card-blog-${blog.id}`}>
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          data-testid={`img-blog-${blog.id}`}
        />
      </div>

      <CardContent className="p-6">
        <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground flex-wrap">
          <div className="flex items-center gap-1" data-testid={`text-date-${blog.id}`}>
            <Calendar className="h-4 w-4" />
            <span>{formatDate(blog.date)}</span>
          </div>
          <div className="flex items-center gap-1" data-testid={`text-author-${blog.id}`}>
            <User className="h-4 w-4" />
            <span>{blog.author}</span>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-3 line-clamp-2" data-testid={`text-title-${blog.id}`}>
          {blog.title}
        </h3>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-3" data-testid={`text-excerpt-${blog.id}`}>
          {blog.excerpt}
        </p>

        <Link href={`/blog/${blog.id}`}>
          <Button variant="outline" className="w-full" data-testid={`button-read-more-${blog.id}`}>
            Read More
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
