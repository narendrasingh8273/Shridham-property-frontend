import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Search, TrendingUp, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PropertyCard from '@/components/PropertyCard';
import BlogCard from '@/components/BlogCard';
import { Property, Blog } from '@/data/types';
import { initialProperties, initialBlogs, heroImage } from '@/data/dummy-data';

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    const storedProperties = localStorage.getItem('properties');
    if (storedProperties) {
      setProperties(JSON.parse(storedProperties));
    } else {
      setProperties(initialProperties);
      localStorage.setItem('properties', JSON.stringify(initialProperties));
    }

    const storedBlogs = localStorage.getItem('blogs');
    if (storedBlogs) {
      setBlogs(JSON.parse(storedBlogs));
    } else {
      setBlogs(initialBlogs);
      localStorage.setItem('blogs', JSON.stringify(initialBlogs));
    }
  }, []);

  const featuredProperties = properties.filter(p => p.isFeatured).slice(0, 6);
  const latestBlogs = blogs.slice(0, 3);

  return (
    <div className="min-h-screen">
      <section
        className="relative h-[60vh] min-h-[500px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`
        }}
        data-testid="section-hero"
      >
        <div className="text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6" data-testid="text-hero-title">
            Find Your Dream Property
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            Discover the perfect house, villa, land, or commercial space with Shridham Property
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/category/House">
              <Button size="lg" className="w-full sm:w-auto gap-2" data-testid="button-hero-browse">
                <Search className="h-5 w-5" />
                Browse Properties
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
                data-testid="button-hero-contact"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg hover-elevate active-elevate-2 transition-all" data-testid="card-stat-properties">
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">500+</h3>
              <p className="text-muted-foreground">Properties Listed</p>
            </div>

            <div className="text-center p-6 rounded-lg hover-elevate active-elevate-2 transition-all" data-testid="card-stat-clients">
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">1,000+</h3>
              <p className="text-muted-foreground">Happy Clients</p>
            </div>

            <div className="text-center p-6 rounded-lg hover-elevate active-elevate-2 transition-all" data-testid="card-stat-experience">
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">15+</h3>
              <p className="text-muted-foreground">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="text-featured-title">
              Featured Properties
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="text-featured-subtitle">
              Explore our handpicked selection of premium properties
            </p>
          </div>

          {featuredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12" data-testid="empty-featured-properties">
              <p className="text-muted-foreground">No featured properties available at the moment.</p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/category/House">
              <Button size="lg" variant="outline" data-testid="button-view-all-properties">
                View All Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="text-blog-title">
              Latest Insights
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="text-blog-subtitle">
              Stay updated with the latest real estate trends and tips
            </p>
          </div>

          {latestBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12" data-testid="empty-blogs">
              <p className="text-muted-foreground">No blog posts available at the moment.</p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/blog">
              <Button size="lg" variant="outline" data-testid="button-view-all-blogs">
                View All Articles
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
