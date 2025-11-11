import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Blog } from '@/data/types';
import { initialBlogs } from '@/data/dummy-data';

export default function AddBlog() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    author: '',
    image: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.excerpt || !formData.content || !formData.author) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive'
      });
      return;
    }

    const storedBlogs = localStorage.getItem('blogs');
    const blogs: Blog[] = storedBlogs ? JSON.parse(storedBlogs) : initialBlogs;

    const newBlog: Blog = {
      id: Math.max(...blogs.map(b => b.id), 0) + 1,
      title: formData.title,
      excerpt: formData.excerpt,
      content: formData.content,
      author: formData.author,
      image: formData.image || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=450&fit=crop',
      date: new Date().toISOString().split('T')[0]
    };

    const updatedBlogs = [newBlog, ...blogs];
    localStorage.setItem('blogs', JSON.stringify(updatedBlogs));

    toast({
      title: 'Success!',
      description: 'Your blog post has been published.',
    });

    setLocation('/blog');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Button
            variant="ghost"
            className="gap-2"
            onClick={() => setLocation('/blog')}
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl" data-testid="text-form-title">Add New Blog Post</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">
                  Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter blog title"
                  required
                  data-testid="input-title"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="author">
                  Author <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="author"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  data-testid="input-author"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt">
                  Excerpt <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="excerpt"
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleChange}
                  placeholder="Brief summary of your blog post"
                  rows={2}
                  required
                  data-testid="input-excerpt"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">
                  Content <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="content"
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  placeholder="Write your blog content here..."
                  rows={12}
                  required
                  data-testid="input-content"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">
                  Featured Image URL <span className="text-muted-foreground">(optional)</span>
                </Label>
                <Input
                  id="image"
                  name="image"
                  type="url"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  data-testid="input-image"
                />
                <p className="text-sm text-muted-foreground">
                  Leave empty to use a default image
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  type="submit"
                  className="gap-2 flex-1"
                  data-testid="button-submit"
                >
                  <Save className="h-4 w-4" />
                  Publish Blog Post
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setLocation('/blog')}
                  data-testid="button-cancel"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
