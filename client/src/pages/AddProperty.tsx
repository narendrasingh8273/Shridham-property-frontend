import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Property } from '@/data/types';
import { initialProperties } from '@/data/dummy-data';

export default function AddProperty() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: '',
    category: '' as Property['category'] | '',
    price: '',
    location: '',
    description: '',
    image: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    parking: '',
    yearBuilt: '',
    isFeatured: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.category || !formData.price || !formData.location || !formData.description || !formData.area) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive'
      });
      return;
    }

    const storedProperties = localStorage.getItem('properties');
    const properties: Property[] = storedProperties ? JSON.parse(storedProperties) : initialProperties;

    const features: Property['features'] = {
      area: formData.area,
    };

    if (formData.bedrooms) features.bedrooms = parseInt(formData.bedrooms);
    if (formData.bathrooms) features.bathrooms = parseInt(formData.bathrooms);
    if (formData.parking) features.parking = formData.parking;
    if (formData.yearBuilt) features.yearBuilt = formData.yearBuilt;

    const newProperty: Property = {
      id: Math.max(...properties.map(p => p.id), 0) + 1,
      title: formData.title,
      category: formData.category as Property['category'],
      price: formData.price,
      location: formData.location,
      description: formData.description,
      image: formData.image || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
      features,
      isFeatured: formData.isFeatured
    };

    const updatedProperties = [newProperty, ...properties];
    localStorage.setItem('properties', JSON.stringify(updatedProperties));

    toast({
      title: 'Success!',
      description: 'Property has been added successfully.',
    });

    setLocation('/');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCategoryChange = (value: string) => {
    setFormData({
      ...formData,
      category: value as Property['category']
    });
  };

  const handleFeaturedChange = (checked: boolean) => {
    setFormData({
      ...formData,
      isFeatured: checked
    });
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Button
            variant="ghost"
            className="gap-2"
            onClick={() => setLocation('/')}
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl" data-testid="text-form-title">Add New Property</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title">
                    Property Title <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Spacious 3BHK Modern House"
                    required
                    data-testid="input-title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">
                    Category <span className="text-destructive">*</span>
                  </Label>
                  <Select value={formData.category} onValueChange={handleCategoryChange} required>
                    <SelectTrigger data-testid="select-category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="House">House</SelectItem>
                      <SelectItem value="Villa">Villa</SelectItem>
                      <SelectItem value="Land">Land</SelectItem>
                      <SelectItem value="Shops">Shops</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="price">
                    Price <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="₹45,00,000"
                    required
                    data-testid="input-price"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">
                    Location <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., Green Valley, Pune"
                    required
                    data-testid="input-location"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">
                  Description <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the property features, amenities, and unique selling points..."
                  rows={4}
                  required
                  data-testid="input-description"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="area">
                    Area <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="area"
                    name="area"
                    value={formData.area}
                    onChange={handleInputChange}
                    placeholder="e.g., 1,850 sq ft"
                    required
                    data-testid="input-area"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bedrooms">
                    Bedrooms <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <Input
                    id="bedrooms"
                    name="bedrooms"
                    type="number"
                    min="0"
                    value={formData.bedrooms}
                    onChange={handleInputChange}
                    placeholder="3"
                    data-testid="input-bedrooms"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="bathrooms">
                    Bathrooms <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <Input
                    id="bathrooms"
                    name="bathrooms"
                    type="number"
                    min="0"
                    value={formData.bathrooms}
                    onChange={handleInputChange}
                    placeholder="2"
                    data-testid="input-bathrooms"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="parking">
                    Parking <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <Input
                    id="parking"
                    name="parking"
                    value={formData.parking}
                    onChange={handleInputChange}
                    placeholder="2 Car Garage"
                    data-testid="input-parking"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="yearBuilt">
                    Year Built <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <Input
                    id="yearBuilt"
                    name="yearBuilt"
                    value={formData.yearBuilt}
                    onChange={handleInputChange}
                    placeholder="2023"
                    data-testid="input-year-built"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">
                    Image URL <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <Input
                    id="image"
                    name="image"
                    type="url"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="https://example.com/property.jpg"
                    data-testid="input-image"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isFeatured"
                  checked={formData.isFeatured}
                  onCheckedChange={handleFeaturedChange}
                  data-testid="checkbox-featured"
                />
                <Label
                  htmlFor="isFeatured"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Mark as Featured Property
                </Label>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  type="submit"
                  className="gap-2 flex-1"
                  data-testid="button-submit"
                >
                  <Save className="h-4 w-4" />
                  Add Property
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setLocation('/')}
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
