import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Home, ChevronDown, Menu, X, Building2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const categories = [
  { name: 'House', path: '/category/House' },
  { name: 'Villa', path: '/category/Villa' },
  { name: 'Land', path: '/category/Land' },
  { name: 'Shops', path: '/category/Shops' },
];

export default function Navbar() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Blog', path: '/blog' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-all">
            <Building2 className="h-6 w-6 text-primary" data-testid="icon-logo" />
            <span className="text-xl font-bold text-foreground" data-testid="text-brand-name">
              Shridham Property
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path}>
                <Button
                  variant={isActive(link.path) ? 'default' : 'ghost'}
                  className="gap-2"
                  data-testid={`link-${link.name.toLowerCase().replace(' ', '-')}`}
                >
                  {link.icon && <link.icon className="h-4 w-4" />}
                  {link.name}
                </Button>
              </Link>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant={location.startsWith('/category') ? 'default' : 'ghost'}
                  className="gap-2"
                  data-testid="button-categories-dropdown"
                >
                  Categories
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {categories.map((category) => (
                  <Link key={category.path} href={category.path}>
                    <DropdownMenuItem
                      className="cursor-pointer"
                      data-testid={`link-category-${category.name.toLowerCase()}`}
                    >
                      {category.name}
                    </DropdownMenuItem>
                  </Link>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/property/add">
              <Button className="gap-2" data-testid="button-add-property">
                <Plus className="h-4 w-4" />
                Add Property
              </Button>
            </Link>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border space-y-2" data-testid="nav-mobile-menu">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path}>
                <Button
                  variant={isActive(link.path) ? 'default' : 'ghost'}
                  className="w-full justify-start gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-${link.name.toLowerCase().replace(' ', '-')}`}
                >
                  {link.icon && <link.icon className="h-4 w-4" />}
                  {link.name}
                </Button>
              </Link>
            ))}

            <div className="pt-2 border-t border-border">
              <p className="px-3 py-2 text-sm font-medium text-muted-foreground">Categories</p>
              {categories.map((category) => (
                <Link key={category.path} href={category.path}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid={`link-mobile-category-${category.name.toLowerCase()}`}
                  >
                    {category.name}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
