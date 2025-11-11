# Shridham Property - Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from Airbnb's property showcasing, Zillow's real estate patterns, and modern property platforms. This visual-rich real estate platform requires engaging imagery, clear property hierarchies, and trust-building design elements.

## Core Design Elements

### Typography
- **Headings**: Use Inter or Poppins (Google Fonts CDN)
  - Hero/Page titles: text-4xl to text-6xl, font-bold
  - Section headers: text-3xl, font-semibold
  - Card titles: text-xl, font-semibold
- **Body**: text-base to text-lg for descriptions
- **Pricing**: text-2xl to text-3xl, font-bold (make prices prominent)
- **Meta info** (location, date): text-sm, font-medium

### Layout System
**Spacing primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20
- Section padding: py-16 to py-20 (desktop), py-12 (mobile)
- Card spacing: p-6
- Container: max-w-7xl mx-auto px-4

### Component Library

**Navigation**
- Sticky navbar with logo left, menu center/right
- Categories dropdown with hover state showing all 4 types
- Mobile: Hamburger menu with slide-in drawer

**Property Cards** (Grid Layout)
- 3-column grid on desktop (lg:grid-cols-3), 2-col tablet (md:grid-cols-2), 1-col mobile
- Image aspect ratio: 16:10 or 4:3
- Hover effect: subtle lift (hover:shadow-xl transition)
- Card structure: Image → Price (overlay/below) → Title → Location → Brief features
- "View Details" button/link

**Property Detail Page**
- Large image gallery (main image + thumbnail grid below or side)
- Split layout: 2/3 images & details, 1/3 sticky sidebar with price, contact form
- Sections: Overview, Features (icon grid), Description, Location (embedded map)

**Blog Components**
- Blog cards: Featured image + title + excerpt + date + "Read More"
- 2-column grid (desktop), 1-column (mobile)
- Blog detail: Full-width content with max-w-3xl, large header image

**Forms**
- Contact form: Single column, generous spacing (gap-6)
- Input fields: Outlined style, p-4 height
- Labels: text-sm font-medium, mb-2
- Submit buttons: Full-width on mobile, auto-width on desktop

## Page-Specific Layouts

**Home Page**
- Hero section (60vh): Large background property image with search overlay
  - Centered search bar with category filter + location input + search button
  - Headline: "Find Your Dream Property" style messaging
- Featured Properties: 3-column grid, 6-9 properties
- Latest Blogs: 3-column grid, 3 recent posts
- Trust indicators section: Stats (properties sold, happy clients, etc.) in 3-4 columns

**Category Pages**
- Page header with category name and count
- Filter sidebar (desktop) or top dropdown (mobile): Price range, location
- Property grid: Same card style as home, 9-12 properties per page
- Pagination or "Load More" button

**Individual Property Page**
- Image gallery: Lightbox-enabled, 4-5 images minimum
- Details grid: 2-column (desktop) showing bedrooms, bathrooms, area, etc.
- Map section: Embedded Google Maps, full-width
- Similar properties carousel at bottom

**Blog Page**
- Header with "Add Blog" button (top right)
- Blog grid: Larger cards than property cards
- Blog detail: Hero image, title, date, full content with proper typography hierarchy

**About Us**
- 2-column split: Company story text + team image/office image
- Mission/Vision cards: 2-3 columns
- Keep content-focused, max-w-6xl

**Contact Page**
- 2-column layout: Contact form (left 60%) + Info sidebar (right 40%)
- Sidebar: Company details, map embed below
- Icons for phone, email, address (Heroicons)

## Images

**Hero Section**: YES - Use large, high-quality property/cityscape image
- Placement: Home page hero (full-width, 60vh)
- Overlay: Dark gradient (50% opacity) for text readability
- Buttons on hero: Use backdrop-blur-md bg-white/10 for glass effect

**Property Images**: Multiple per listing
- Main images: High-res lifestyle shots of properties
- Detail page: 5-8 images showing different rooms/angles

**Blog Images**: Featured image for each post
- Aspect ratio: 16:9, placed above title

**About Us**: Office/team photo, 1-2 images
**Contact**: Optional map-only, no decorative images needed

## Icons
Use **Heroicons** (CDN) for:
- Navigation icons (menu, close)
- Property features (bed, bath, area icons)
- Contact info icons
- Social media icons in footer

## Accessibility
- All images: descriptive alt text
- Forms: label/input associations, focus states with ring-2
- Keyboard navigation: focus:outline focus:ring-2
- Sufficient contrast for all text overlays on images

## Key Interactions
- Property cards: Hover lift effect, cursor pointer
- Navigation: Smooth scroll to sections
- Dropdown: Hover to show, click to navigate
- Image galleries: Click to enlarge (lightbox)
- Forms: Real-time validation states
- NO complex animations - keep transitions smooth and simple (transition-all duration-300)