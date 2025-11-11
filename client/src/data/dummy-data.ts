import { Property, Blog, ContactInfo } from './types';

import heroImage from '@assets/generated_images/Hero_cityscape_at_sunset_f6f0efcb.png';
import house1 from '@assets/generated_images/Modern_3BHK_house_exterior_a8fac2f9.png';
import house2 from '@assets/generated_images/Traditional_brick_house_exterior_5f771b9f.png';
import house3 from '@assets/generated_images/Contemporary_glass_house_twilight_7834a564.png';
import villa1 from '@assets/generated_images/Mediterranean_villa_with_pool_4ef90814.png';
import villa2 from '@assets/generated_images/Modern_luxury_villa_estate_c9c30160.png';
import villa3 from '@assets/generated_images/Hillside_villa_panoramic_views_f5bed7c5.png';
import land1 from '@assets/generated_images/Commercial_land_plot_development_151dcd27.png';
import land2 from '@assets/generated_images/Residential_land_rolling_hills_f4e8c4fb.png';
import shop1 from '@assets/generated_images/Modern_retail_shop_storefront_c60d837a.png';
import shop2 from '@assets/generated_images/Shopping_complex_commercial_units_c65b6295.png';
import blog1 from '@assets/generated_images/Real_estate_investment_tips_e95b9239.png';
import blog2 from '@assets/generated_images/Home_buying_success_moment_4a3df9da.png';
import blog3 from '@assets/generated_images/Property_market_trends_cityscape_4c4af34d.png';

export { heroImage };

export const initialProperties: Property[] = [
  {
    id: 1,
    title: "Spacious 3BHK Modern House",
    category: "House",
    price: "₹45,00,000",
    location: "Green Valley, Pune",
    image: house1,
    images: [house1, house2, house3],
    description: "Beautiful modern 3-bedroom house with contemporary design, well-maintained front yard, and excellent natural lighting. Perfect for families looking for a comfortable and stylish home in a peaceful neighborhood.",
    features: {
      bedrooms: 3,
      bathrooms: 2,
      area: "1,850 sq ft",
      parking: "2 Car Garage",
      yearBuilt: "2022"
    },
    isFeatured: true
  },
  {
    id: 2,
    title: "Elegant Brick House with Garden",
    category: "House",
    price: "₹52,00,000",
    location: "Riverside Colony, Indore",
    image: house2,
    images: [house2, house1, house3],
    description: "Charming two-story house featuring traditional brick facade, pitched roof, and beautifully landscaped garden. Located on a tree-lined street in a well-established suburban community.",
    features: {
      bedrooms: 4,
      bathrooms: 3,
      area: "2,200 sq ft",
      parking: "2 Car Garage",
      yearBuilt: "2021"
    },
    isFeatured: true
  },
  {
    id: 3,
    title: "Contemporary Glass House",
    category: "House",
    price: "₹68,00,000",
    location: "Skyline Heights, Bangalore",
    image: house3,
    images: [house3, house1, house2],
    description: "Stunning contemporary house with large glass windows, minimalist design, and open floor plan. Features stone and wood accents with modern landscaping and smart home technology.",
    features: {
      bedrooms: 4,
      bathrooms: 3,
      area: "2,500 sq ft",
      parking: "3 Car Garage",
      yearBuilt: "2023"
    },
    isFeatured: false
  },
  {
    id: 4,
    title: "Luxury Mediterranean Villa with Pool",
    category: "Villa",
    price: "₹1,25,00,000",
    location: "Palm Gardens, Goa",
    image: villa1,
    images: [villa1, villa2, villa3],
    description: "Exquisite Mediterranean-style villa featuring a private swimming pool, white stucco walls, terracotta roof tiles, and tropical landscaping. Resort-style living with premium amenities and stunning outdoor entertainment areas.",
    features: {
      bedrooms: 5,
      bathrooms: 4,
      area: "4,200 sq ft",
      parking: "4 Car Garage",
      yearBuilt: "2022"
    },
    isFeatured: true
  },
  {
    id: 5,
    title: "Grand Modern Villa Estate",
    category: "Villa",
    price: "₹2,10,00,000",
    location: "Mountain View, Lonavala",
    image: villa2,
    images: [villa2, villa1, villa3],
    description: "Prestigious multi-level villa with contemporary architecture, floor-to-ceiling windows, infinity pool, and manicured gardens. Breathtaking mountain views and world-class finishes throughout.",
    features: {
      bedrooms: 6,
      bathrooms: 5,
      area: "6,000 sq ft",
      parking: "5 Car Garage",
      yearBuilt: "2023"
    },
    isFeatured: true
  },
  {
    id: 6,
    title: "Hillside Villa with Panoramic Views",
    category: "Villa",
    price: "₹1,85,00,000",
    location: "Sunset Hills, Mumbai",
    image: villa3,
    images: [villa3, villa1, villa2],
    description: "Exclusive hillside villa offering spectacular panoramic views, sleek modern design, cantilevered structure, and expansive outdoor deck. Premium lifestyle property with unmatched privacy and luxury.",
    features: {
      bedrooms: 5,
      bathrooms: 4,
      area: "5,200 sq ft",
      parking: "4 Car Garage",
      yearBuilt: "2023"
    },
    isFeatured: false
  },
  {
    id: 7,
    title: "Prime Commercial Land Plot",
    category: "Land",
    price: "₹75,00,000",
    location: "Business District, Hyderabad",
    image: land1,
    images: [land1, land2],
    description: "Excellent commercial land opportunity in prime business district. Cleared and leveled terrain ready for development. Ideal for commercial complex, office building, or mixed-use development.",
    features: {
      area: "8,000 sq ft",
      yearBuilt: "N/A"
    },
    isFeatured: false
  },
  {
    id: 8,
    title: "Scenic Residential Land with Hills View",
    category: "Land",
    price: "₹32,00,000",
    location: "Green Meadows, Nashik",
    image: land2,
    images: [land2, land1],
    description: "Beautiful residential land plot with natural vegetation, rolling hills, and mountain backdrop. Surveyed boundaries with excellent development potential in peaceful countryside setting.",
    features: {
      area: "5,500 sq ft",
      yearBuilt: "N/A"
    },
    isFeatured: false
  },
  {
    id: 9,
    title: "Modern Retail Shop - Street Level",
    category: "Shops",
    price: "₹42,00,000",
    location: "City Center, Delhi",
    image: shop1,
    images: [shop1, shop2],
    description: "Contemporary retail shop with large display windows and modern facade. Street-level visibility in high-traffic urban area. Perfect for boutique, cafe, or professional services.",
    features: {
      area: "1,200 sq ft",
      parking: "Street Parking",
      yearBuilt: "2022"
    },
    isFeatured: true
  },
  {
    id: 10,
    title: "Commercial Shopping Complex Units",
    category: "Shops",
    price: "₹95,00,000",
    location: "Metro Plaza, Chennai",
    image: shop2,
    images: [shop2, shop1],
    description: "Multiple retail units in modern shopping complex with excellent foot traffic. Ground floor shops with large windows and dedicated parking area. Prime business district location.",
    features: {
      area: "3,500 sq ft",
      parking: "Complex Parking",
      yearBuilt: "2023"
    },
    isFeatured: false
  }
];

export const initialBlogs: Blog[] = [
  {
    id: 1,
    title: "Smart Real Estate Investment Tips for 2025",
    excerpt: "Discover proven strategies to maximize your real estate investment returns in today's dynamic market.",
    content: `Real estate investment remains one of the most reliable wealth-building strategies. Here are essential tips to guide your investment decisions in 2025:

**1. Research Market Trends**
Understanding local market dynamics is crucial. Study price trends, demand patterns, and upcoming infrastructure projects in your target area.

**2. Location is Everything**
Choose properties in areas with good connectivity, amenities, and growth potential. Proximity to schools, hospitals, and commercial centers adds value.

**3. Diversify Your Portfolio**
Don't put all your eggs in one basket. Consider a mix of residential, commercial, and land investments to balance risk and returns.

**4. Understand Legal Aspects**
Ensure all property documents are verified and clear. Work with legal experts to avoid future complications.

**5. Calculate ROI Carefully**
Factor in all costs including taxes, maintenance, and potential rental income. A thorough financial analysis prevents costly mistakes.

**6. Think Long-Term**
Real estate is a long-term investment. Be patient and resist the urge to make quick decisions based on short-term market fluctuations.

**7. Work with Professionals**
Partner with experienced real estate agents who understand the local market and can guide you to the best opportunities.

At Shridham Property, we help investors make informed decisions with our deep market knowledge and personalized service.`,
    image: blog1,
    date: "2025-01-15",
    author: "Rajesh Kumar"
  },
  {
    id: 2,
    title: "Complete Home Buying Guide for First-Time Buyers",
    excerpt: "Everything you need to know about purchasing your first home, from budgeting to closing the deal.",
    content: `Buying your first home is an exciting milestone. This comprehensive guide will help you navigate the process with confidence:

**Step 1: Assess Your Finances**
Calculate your budget considering your income, savings, and loan eligibility. Include costs for down payment, registration, and moving expenses.

**Step 2: Get Pre-Approved for a Loan**
Secure a home loan pre-approval to understand your purchasing power and strengthen your negotiating position.

**Step 3: Define Your Requirements**
List your must-haves and nice-to-haves. Consider location, size, amenities, and proximity to work and schools.

**Step 4: Start Your Property Search**
Work with a trusted real estate agent to find properties matching your criteria. Visit multiple properties before making a decision.

**Step 5: Inspect Thoroughly**
Conduct detailed property inspections. Check structural integrity, legal documents, and amenities claimed by sellers.

**Step 6: Negotiate Wisely**
Don't hesitate to negotiate the price based on market research and property condition. Your agent can help secure the best deal.

**Step 7: Complete Legal Formalities**
Hire a lawyer to verify all documents. Ensure clear title, proper approvals, and compliance with regulations.

**Step 8: Close the Deal**
Complete payment formalities, register the property, and collect all necessary documents. Congratulations on your new home!

Shridham Property specializes in guiding first-time buyers through every step, ensuring a smooth and stress-free experience.`,
    image: blog2,
    date: "2025-01-10",
    author: "Priya Sharma"
  },
  {
    id: 3,
    title: "Understanding Property Market Trends in India",
    excerpt: "An in-depth analysis of current real estate market trends and what they mean for buyers and investors.",
    content: `The Indian property market is experiencing significant transformation. Here's what you need to know:

**Current Market Dynamics**
Post-pandemic recovery has brought renewed interest in real estate. Demand for spacious homes and properties in suburbs has increased.

**Technology Integration**
Virtual tours, digital documentation, and online transactions are becoming standard. PropTech is revolutionizing how properties are bought and sold.

**Sustainable Living**
Eco-friendly homes with green certifications are gaining popularity. Buyers increasingly value energy efficiency and sustainable features.

**Infrastructure Development**
Government initiatives like metro expansion and smart cities are creating new property hotspots. Track infrastructure projects for investment opportunities.

**Interest Rate Trends**
Favorable home loan interest rates are encouraging homeownership. However, rates are subject to economic conditions and policy changes.

**Regional Variations**
Different cities show varying growth patterns. Tier 2 and Tier 3 cities are emerging as attractive investment destinations with lower entry costs.

**Regulatory Changes**
RERA and other regulations have increased transparency and buyer protection. Stay informed about legal frameworks in your target market.

**Future Outlook**
Experts predict steady growth with focus on affordable housing and premium segments. Smart planning can help you capitalize on emerging trends.

Stay ahead of the market with Shridham Property's expert insights and personalized guidance for all your real estate needs.`,
    image: blog3,
    date: "2025-01-05",
    author: "Amit Patel"
  }
];

export const contactInfo: ContactInfo = {
  companyName: "Shridham Property",
  address: "123 Property Plaza, MG Road, Bangalore - 560001, Karnataka, India",
  phone: "+91 98765 43210",
  email: "info@shridhamproperty.com",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9372469814895!2d77.60396931482247!3d12.971598990856488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
};
