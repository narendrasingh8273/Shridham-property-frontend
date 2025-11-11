import { Link } from "wouter";
import { Home, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-center max-w-md mx-4">
        <div className="flex justify-center mb-6">
          <div className="h-20 w-20 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertCircle className="h-10 w-10 text-destructive" data-testid="icon-not-found" />
          </div>
        </div>
        
        <h1 className="text-6xl font-bold text-foreground mb-4" data-testid="text-404">404</h1>
        <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid="text-not-found-title">
          Page Not Found
        </h2>
        
        <p className="text-muted-foreground mb-8" data-testid="text-not-found-message">
          The page you're looking for doesn't exist or has been moved. 
          Let's get you back to exploring great properties.
        </p>

        <Link href="/">
          <Button className="gap-2" size="lg" data-testid="button-back-home">
            <Home className="h-5 w-5" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
