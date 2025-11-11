import { useState, useEffect } from 'react';
import { useRoute, Link } from 'wouter';
import { MapPin, Home, Maximize, Calendar, ArrowLeft, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Property } from '@/data/types';
import { initialProperties } from '@/data/dummy-data';

export default function PropertyDetail() {
  const [, params] = useRoute('/property/:id');
  const propertyId = params?.id ? parseInt(params.id) : null;
  const [property, setProperty] = useState<Property | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>('');

  useEffect(() => {
    if (propertyId) {
      const storedProperties = localStorage.getItem('properties');
      const properties: Property[] = storedProperties 
        ? JSON.parse(storedProperties) 
        : initialProperties;
      
      const found = properties.find(p => p.id === propertyId);
      if (found) {
        setProperty(found);
        setSelectedImage(found.image);
      }
    }
  }, [propertyId]);

  const handleDeleteProperty = () => {
    const storedProperties = localStorage.getItem('properties');
    const properties: Property[] = storedProperties 
      ? JSON.parse(storedProperties) 
      : initialProperties;
    
    const updatedProperties = properties.filter(p => p.id !== propertyId);
    localStorage.setItem('properties', JSON.stringify(updatedProperties));
    
    window.location.href = '/';
  };

  if (!property) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Property Not Found</h2>
          <Link href="/">
            <Button data-testid="button-back-home">Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const images = property.images || [property.image];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="gap-2" data-testid="button-back">
              <ArrowLeft className="h-4 w-4" />
              Back to Properties
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="relative aspect-video rounded-lg overflow-hidden mb-4">
                <img
                  src={selectedImage}
                  alt={property.title}
                  className="w-full h-full object-cover"
                  data-testid="img-property-main"
                />
                {property.isFeatured && (
                  <Badge
                    className="absolute top-4 left-4 bg-destructive text-destructive-foreground"
                    data-testid="badge-featured"
                  >
                    Featured
                  </Badge>
                )}
              </div>

              {images.length > 1 && (
                <div className="grid grid-cols-3 gap-4">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`aspect-video rounded-lg overflow-hidden hover-elevate active-elevate-2 transition-all ${
                        selectedImage === img ? 'ring-2 ring-primary' : ''
                      }`}
                      data-testid={`button-thumbnail-${idx}`}
                    >
                      <img
                        src={img}
                        alt={`${property.title} - Image ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">Description</h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line" data-testid="text-description">
                  {property.description}
                </p>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">Features</h2>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(property.features).map(([key, value]) => {
                    if (value === undefined || value === null) return null;
                    
                    const label = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
                    
                    return (
                      <div key={key} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50" data-testid={`feature-${key}`}>
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          {key === 'bedrooms' || key === 'bathrooms' ? (
                            <Home className="h-5 w-5 text-primary" />
                          ) : key === 'area' ? (
                            <Maximize className="h-5 w-5 text-primary" />
                          ) : (
                            <Calendar className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">{label}</p>
                          <p className="font-semibold text-foreground">{value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <Badge className="mb-4" data-testid="badge-category">
                  {property.category}
                </Badge>
                
                <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-title">
                  {property.title}
                </h1>

                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <MapPin className="h-5 w-5 flex-shrink-0" />
                  <span data-testid="text-location">{property.location}</span>
                </div>

                <div className="mb-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground mb-1">Price</p>
                  <p className="text-4xl font-bold text-primary" data-testid="text-price">
                    {property.price}
                  </p>
                </div>

                <div className="space-y-3">
                  <Link href="/contact">
                    <Button className="w-full" size="lg" data-testid="button-contact">
                      Contact Agent
                    </Button>
                  </Link>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="destructive"
                        className="w-full gap-2"
                        data-testid="button-delete-property"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete Property
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Property</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete this property? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleDeleteProperty}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          data-testid="button-confirm-delete"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
