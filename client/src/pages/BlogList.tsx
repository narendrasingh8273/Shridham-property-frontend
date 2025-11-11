import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { PlusCircle, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BlogCard from '@/components/BlogCard';
import { Blog } from '@/data/types';
import { initialBlogs } from '@/data/dummy-data';

export default function BlogList() {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    const storedBlogs = localStorage.getItem('blogs');
    if (storedBlogs) {
      setBlogs(JSON.parse(storedBlogs));
    } else {
      setBlogs(initialBlogs);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div className="flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-primary" data-testid="icon-blog" />
            <div>
              <h1 className="text-4xl font-bold text-foreground" data-testid="text-blog-title">
                Real Estate Insights
              </h1>
              <p className="text-muted-foreground mt-1" data-testid="text-blog-count">
                {blogs.length} {blogs.length === 1 ? 'article' : 'articles'}
              </p>
            </div>
          </div>
          
          <Link href="/blog/add">
            <Button className="gap-2" data-testid="button-add-blog">
              <PlusCircle className="h-5 w-5" />
              Add Blog Post
            </Button>
          </Link>
        </div>

        {blogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20" data-testid="empty-blogs">
            <div className="max-w-md mx-auto">
              <div className="h-16 w-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No Blog Posts Yet
              </h3>
              <p className="text-muted-foreground mb-6">
                Be the first to share valuable real estate insights with our community.
              </p>
              <Link href="/blog/add">
                <Button className="gap-2" data-testid="button-add-first-blog">
                  <PlusCircle className="h-5 w-5" />
                  Create Your First Post
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
