export interface Property {
  id: number;
  title: string;
  category: 'House' | 'Villa' | 'Land' | 'Shops';
  price: string;
  location: string;
  image: string;
  images?: string[];
  description: string;
  features: {
    bedrooms?: number;
    bathrooms?: number;
    area: string;
    parking?: string;
    yearBuilt?: string;
    [key: string]: string | number | undefined;
  };
  isFeatured?: boolean;
}

export interface Blog {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
}

export interface ContactInfo {
  companyName: string;
  address: string;
  phone: string;
  email: string;
  mapEmbedUrl: string;
}
