import { useState, useEffect } from 'react';
import { useRoute } from 'wouter';
import PropertyCard from '@/components/PropertyCard';
import { Property } from '@/data/types';
import { initialProperties } from '@/data/dummy-data';
import { Filter } from 'lucide-react';

export default function Category() {
  const [, params] = useRoute('/category/:category');
  const category = params?.category as Property['category'];
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    const storedProperties = localStorage.getItem('properties');
    if (storedProperties) {
      setProperties(JSON.parse(storedProperties));
    } else {
      setProperties(initialProperties);
    }
  }, []);

  const filteredProperties = properties.filter(p => p.category === category);

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Filter className="h-8 w-8 text-primary" data-testid="icon-filter" />
            <h1 className="text-4xl font-bold text-foreground" data-testid="text-category-title">
              {category}
            </h1>
          </div>
          <p className="text-muted-foreground text-lg" data-testid="text-category-count">
            {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} found
          </p>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20" data-testid="empty-category-properties">
            <div className="max-w-md mx-auto">
              <div className="h-16 w-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Filter className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No Properties Found
              </h3>
              <p className="text-muted-foreground">
                We don't have any {category.toLowerCase()} properties listed at the moment. 
                Check back soon or explore other categories.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
