import { Link } from 'wouter';
import { MapPin, Home, Maximize } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Property } from '@/data/types';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all group" data-testid={`card-property-${property.id}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          data-testid={`img-property-${property.id}`}
        />
        <Badge
          className="absolute top-4 right-4"
          variant="default"
          data-testid={`badge-category-${property.id}`}
        >
          {property.category}
        </Badge>
        {property.isFeatured && (
          <Badge
            className="absolute top-4 left-4 bg-destructive text-destructive-foreground"
            data-testid={`badge-featured-${property.id}`}
          >
            Featured
          </Badge>
        )}
      </div>

      <CardContent className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-foreground mb-2 line-clamp-1" data-testid={`text-title-${property.id}`}>
            {property.title}
          </h3>
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="line-clamp-1" data-testid={`text-location-${property.id}`}>{property.location}</span>
          </div>
          <p className="text-3xl font-bold text-primary" data-testid={`text-price-${property.id}`}>
            {property.price}
          </p>
        </div>

        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground flex-wrap">
          {property.features.bedrooms && (
            <div className="flex items-center gap-1" data-testid={`text-bedrooms-${property.id}`}>
              <Home className="h-4 w-4" />
              <span>{property.features.bedrooms} Beds</span>
            </div>
          )}
          {property.features.bathrooms && (
            <div className="flex items-center gap-1" data-testid={`text-bathrooms-${property.id}`}>
              <Home className="h-4 w-4" />
              <span>{property.features.bathrooms} Baths</span>
            </div>
          )}
          <div className="flex items-center gap-1" data-testid={`text-area-${property.id}`}>
            <Maximize className="h-4 w-4" />
            <span>{property.features.area}</span>
          </div>
        </div>

        <Link href={`/property/${property.id}`}>
          <Button className="w-full" data-testid={`button-view-details-${property.id}`}>
            View Details
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
