import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import mensKurta from "@/assets/mens-kurta.jpg";
import womensLawn from "@/assets/womens-lawn.jpg";
import dupatta from "@/assets/dupatta.jpg";

const Sale = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 12,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const saleProducts = [
    {
      name: "Embroidered Chiffon Suit",
      price: 8500,
      originalPrice: 12000,
      image: womensLawn,
      isOnSale: true,
    },
    {
      name: "Designer Sherwani",
      price: 12000,
      originalPrice: 15000,
      image: mensKurta,
      isOnSale: true,
    },
    {
      name: "Silk Dupatta Collection",
      price: 2800,
      originalPrice: 4000,
      image: dupatta,
      isOnSale: true,
    },
    {
      name: "Premium Cotton Kurta",
      price: 3200,
      originalPrice: 4500,
      image: mensKurta,
      isOnSale: true,
    },
    {
      name: "Lawn Summer Collection",
      price: 4200,
      originalPrice: 6000,
      image: womensLawn,
      isOnSale: true,
    },
    {
      name: "Traditional Waistcoat",
      price: 1800,
      originalPrice: 2500,
      image: mensKurta,
      isOnSale: true,
    },
    {
      name: "Designer Clutch Bag",
      price: 1400,
      originalPrice: 2200,
      image: dupatta,
      isOnSale: true,
    },
    {
      name: "Casual Trouser Suit",
      price: 4200,
      originalPrice: 5500,
      image: womensLawn,
      isOnSale: true,
    },
  ];

  const flashDeals = [
    {
      name: "Flash Deal: Bridal Lehenga",
      price: 18000,
      originalPrice: 25000,
      image: womensLawn,
      isOnSale: true,
    },
    {
      name: "Flash Deal: Formal Kurta Set",
      price: 4500,
      originalPrice: 6500,
      image: mensKurta,
      isOnSale: true,
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Timer */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-destructive text-destructive-foreground font-medium">
            <Zap className="w-4 h-4 mr-1" />
            Limited Time Offer
          </Badge>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
            Grand Sale - Up to 50% Off
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Don't miss out on incredible savings across our entire collection. 
            Premium Pakistani fashion at unbeatable prices.
          </p>

          {/* Countdown Timer */}
          <div className="bg-gradient-hero rounded-2xl p-6 text-primary-foreground max-w-md mx-auto">
            <div className="flex items-center justify-center mb-4">
              <Clock className="w-5 h-5 mr-2" />
              <span className="font-semibold">Sale Ends In:</span>
            </div>
            <div className="grid grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">{timeLeft.days}</div>
                <div className="text-sm opacity-75">Days</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{timeLeft.hours}</div>
                <div className="text-sm opacity-75">Hours</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{timeLeft.minutes}</div>
                <div className="text-sm opacity-75">Minutes</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{timeLeft.seconds}</div>
                <div className="text-sm opacity-75">Seconds</div>
              </div>
            </div>
          </div>
        </div>

        {/* Flash Deals */}
        <section className="mb-16">
          <div className="bg-destructive/10 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h2 className="font-display text-2xl font-bold text-primary mb-2 flex items-center justify-center">
                <Zap className="w-6 h-6 mr-2 text-destructive" />
                Flash Deals
              </h2>
              <p className="text-muted-foreground">
                Limited quantity deals with extra savings
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {flashDeals.map((product, index) => (
                <div key={index} className="relative">
                  <ProductCard {...product} />
                  <div className="absolute top-2 right-2 bg-destructive text-destructive-foreground px-2 py-1 rounded text-xs font-bold">
                    LIMITED
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* All Sale Products */}
        <section>
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl font-bold text-primary mb-2">
              All Sale Items
            </h2>
            <p className="text-muted-foreground">
              Browse our complete collection of discounted items
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {saleProducts.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline" className="hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              Load More Sale Items
            </Button>
          </div>
        </section>

        {/* Sale Policy */}
        <div className="mt-16 bg-soft-beige rounded-2xl p-8">
          <h3 className="font-display text-xl font-bold text-primary mb-4 text-center">
            Sale Terms & Conditions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-muted-foreground">
            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">1</span>
              </div>
              <p>Sale prices are valid for limited time only</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">2</span>
              </div>
              <p>Cannot be combined with other offers</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">3</span>
              </div>
              <p>Standard return policy applies</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sale;