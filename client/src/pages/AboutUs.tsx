import { Building2, Target, Eye, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import officeImage from '@assets/generated_images/Modern_real_estate_office_c2bb51b5.png';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${officeImage})`
        }}
        data-testid="section-hero"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center max-w-4xl mx-auto px-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4" data-testid="text-hero-title">
              About Shridham Property
            </h1>
            <p className="text-lg text-white/90" data-testid="text-hero-subtitle">
              Your Trusted Partner in Real Estate Since 2010
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="h-8 w-8 text-primary" data-testid="icon-building" />
              <h2 className="text-3xl font-bold text-foreground">Our Story</h2>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed" data-testid="text-story">
              <p>
                Founded in 2010, Shridham Property has been at the forefront of the real estate industry, 
                helping thousands of clients find their dream properties. Our journey began with a simple 
                mission: to make property buying and selling transparent, accessible, and rewarding for everyone.
              </p>
              <p>
                Over the years, we've built a reputation for integrity, professionalism, and deep market 
                knowledge. Our team of experienced real estate professionals is dedicated to understanding 
                your unique needs and delivering personalized solutions that exceed expectations.
              </p>
              <p>
                Today, we proudly serve clients across major cities in India, offering a diverse portfolio 
                of residential and commercial properties. Whether you're a first-time homebuyer, seasoned 
                investor, or looking to sell your property, we're here to guide you every step of the way.
              </p>
            </div>
          </div>

          <div>
            <img
              src={officeImage}
              alt="Shridham Property Office"
              className="rounded-lg shadow-lg w-full"
              data-testid="img-office"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <Card className="hover-elevate active-elevate-2 transition-all" data-testid="card-mission">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Target className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Our Mission</h3>
              <p className="text-muted-foreground">
                To revolutionize the real estate experience by providing transparent, efficient, 
                and customer-centric property solutions that help people achieve their dreams.
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate active-elevate-2 transition-all" data-testid="card-vision">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Our Vision</h3>
              <p className="text-muted-foreground">
                To be India's most trusted real estate platform, setting new standards for 
                quality, transparency, and customer satisfaction in the property market.
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate active-elevate-2 transition-all" data-testid="card-values">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Our Values</h3>
              <p className="text-muted-foreground">
                Integrity, transparency, customer focus, and innovation drive everything we do. 
                We believe in building lasting relationships based on trust and mutual success.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-why-choose-title">
            Why Choose Shridham Property?
          </h2>
          <div className="space-y-4 text-muted-foreground text-lg leading-relaxed" data-testid="text-why-choose">
            <p>
              With over 15 years of experience, we've helped more than 1,000 families find their perfect homes 
              and assisted countless investors in making smart property decisions. Our extensive network, 
              market expertise, and commitment to excellence make us the preferred choice for all your real estate needs.
            </p>
            <p>
              Whether you're buying your first home, upgrading to a larger property, investing in commercial 
              real estate, or looking for the perfect plot of land, our team is here to make your real estate 
              journey smooth, successful, and rewarding.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
