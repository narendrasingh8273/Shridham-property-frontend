import { useState, useEffect } from 'react';
import { useRoute, Link } from 'wouter';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Blog } from '@/data/types';
import { initialBlogs } from '@/data/dummy-data';

export default function BlogDetail() {
  const [, params] = useRoute('/blog/:id');
  const blogId = params?.id ? parseInt(params.id) : null;
  const [blog, setBlog] = useState<Blog | null>(null);

  useEffect(() => {
    if (blogId) {
      const storedBlogs = localStorage.getItem('blogs');
      const blogs: Blog[] = storedBlogs ? JSON.parse(storedBlogs) : initialBlogs;
      
      const found = blogs.find(b => b.id === blogId);
      if (found) {
        setBlog(found);
      }
    }
  }, [blogId]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (!blog) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Blog Post Not Found</h2>
          <Link href="/blog">
            <Button data-testid="button-back-blog">Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${blog.image})`
        }}
        data-testid="img-blog-hero"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center max-w-4xl mx-auto px-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6" data-testid="text-blog-title">
              {blog.title}
            </h1>
            <div className="flex items-center justify-center gap-6 text-white/90">
              <div className="flex items-center gap-2" data-testid="text-blog-date">
                <Calendar className="h-5 w-5" />
                <span>{formatDate(blog.date)}</span>
              </div>
              <div className="flex items-center gap-2" data-testid="text-blog-author">
                <User className="h-5 w-5" />
                <span>{blog.author}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Link href="/blog">
            <Button variant="ghost" className="gap-2" data-testid="button-back">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Button>
          </Link>
        </div>

        <article className="prose prose-lg max-w-none">
          <div className="text-muted-foreground leading-relaxed whitespace-pre-line" data-testid="text-blog-content">
            {blog.content}
          </div>
        </article>

        <div className="mt-12 pt-8 border-t border-border">
          <h3 className="text-xl font-semibold text-foreground mb-4">Share this article</h3>
          <p className="text-muted-foreground">
            Found this helpful? Share it with others who might benefit from these insights.
          </p>
        </div>
      </div>
    </div>
  );
}
