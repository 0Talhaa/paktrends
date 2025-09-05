import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/ProductCard";
import { ChevronLeft, ChevronRight, Star, Truck, Shield, Headphones } from "lucide-react";
import { useState } from "react";
import heroModel from "@/assets/hero-model.jpg";
import mensKurta from "@/assets/mens-kurta.jpg";
import womensLawn from "@/assets/womens-lawn.jpg";
import dupatta from "@/assets/dupatta.jpg";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const trendingProducts = [
    {
      name: "Embroidered Chiffon Suit",
      price: 8500,
      originalPrice: 12000,
      image: womensLawn,
      isNew: true,
      isOnSale: true,
    },
    {
      name: "Premium Cotton Kurta",
      price: 4500,
      image: mensKurta,
      isNew: true,
    },
    {
      name: "Silk Dupatta with Gold Work",
      price: 3200,
      originalPrice: 4000,
      image: dupatta,
      isOnSale: true,
    },
    {
      name: "Traditional Lawn Collection",
      price: 6800,
      image: womensLawn,
      isNew: true,
    },
  ];

  const sliderImages = [
    {
      image: heroModel,
      title: "New Collection",
      subtitle: "Elegance Redefined",
      description: "Discover our latest Pakistani fashion with contemporary designs"
    },
    {
      image: womensLawn,
      title: "Summer Lawn",
      subtitle: "Fresh & Breathable",
      description: "Premium lawn suits perfect for the season"
    },
    {
      image: mensKurta,
      title: "Men's Formal",
      subtitle: "Classic Sophistication",
      description: "Timeless kurtas for every occasion"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Image Slider */}
      <section className="relative h-[70vh] overflow-hidden">
        <div className="relative w-full h-full">
          {sliderImages.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
                index === currentSlide ? 'translate-x-0' : 
                index < currentSlide ? '-translate-x-full' : 'translate-x-full'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40" />
              <div className="absolute inset-0 flex items-center justify-center text-center text-primary-foreground">
                <div className="max-w-4xl px-4">
                  <Badge className="mb-4 bg-accent text-primary font-medium text-sm">
                    {slide.title}
                  </Badge>
                  <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
                    {slide.subtitle}
                  </h1>
                  <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
                    {slide.description}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="bg-accent text-primary hover:bg-accent/90 hover:shadow-glow transition-all duration-300">
                      Shop Collection
                    </Button>
                    <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slider Controls */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/20"
          onClick={prevSlide}
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/20"
          onClick={nextSlide}
        >
          <ChevronRight className="w-6 h-6" />
        </Button>

        {/* Slider Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
          {sliderImages.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-accent' : 'bg-primary-foreground/40'
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-soft-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Free Shipping</h3>
              <p className="text-muted-foreground">Free shipping on orders over Rs. 5000</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Quality Guarantee</h3>
              <p className="text-muted-foreground">Premium fabrics and authentic craftsmanship</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">24/7 Support</h3>
              <p className="text-muted-foreground">Dedicated customer service team</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
              Trending Now
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our most popular pieces that blend traditional Pakistani elegance with modern style
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-accent hover:text-primary transition-all duration-300">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
              What Our Customers Say
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Fatima Khan",
                comment: "Beautiful quality and authentic Pakistani designs. The embroidery work is exceptional!",
                rating: 5,
              },
              {
                name: "Ahmed Ali",
                comment: "Perfect fit and premium fabric. Great collection for formal occasions.",
                rating: 5,
              },
              {
                name: "Saira Sheikh",
                comment: "Love the modern twist on traditional wear. Fast delivery and excellent service.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-background p-6 rounded-lg shadow-card">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-4 italic">"{testimonial.comment}"</p>
                <p className="font-semibold text-primary">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;