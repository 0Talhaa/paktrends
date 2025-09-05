import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import womensLawn from "@/assets/womens-lawn.jpg";
import dupatta from "@/assets/dupatta.jpg";

const WomensCollection = () => {
  const womensProducts = {
    formal: [
      {
        name: "Embroidered Chiffon Suit",
        price: 8500,
        image: womensLawn,
        isNew: true,
      },
      {
        name: "Designer Bridal Lehenga",
        price: 25000,
        originalPrice: 30000,
        image: womensLawn,
        isOnSale: true,
      },
      {
        name: "Silk Party Wear Suit",
        price: 12000,
        image: womensLawn,
      },
      {
        name: "Heavy Embroidered Sharara",
        price: 15000,
        image: womensLawn,
        isNew: true,
      },
    ],
    casual: [
      {
        name: "Cotton Lawn Suit",
        price: 4500,
        image: womensLawn,
      },
      {
        name: "Printed Casual Kameez",
        price: 3200,
        image: womensLawn,
        isNew: true,
      },
      {
        name: "Summer Lawn Collection",
        price: 3800,
        image: womensLawn,
      },
      {
        name: "Casual Trouser Suit",
        price: 4200,
        originalPrice: 5000,
        image: womensLawn,
        isOnSale: true,
      },
    ],
    accessories: [
      {
        name: "Silk Dupatta with Gold Work",
        price: 3200,
        image: dupatta,
      },
      {
        name: "Handwoven Pashmina Shawl",
        price: 5500,
        image: dupatta,
        isNew: true,
      },
      {
        name: "Embroidered Dupatta",
        price: 2800,
        image: dupatta,
      },
      {
        name: "Designer Clutch Bag",
        price: 1800,
        originalPrice: 2200,
        image: dupatta,
        isOnSale: true,
      },
    ],
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-accent text-primary font-medium">
            Women's Fashion
          </Badge>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
            Women's Collection
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Embrace the beauty of Pakistani fashion with our exquisite women's collection. 
            From elegant formal wear to comfortable daily essentials.
          </p>
        </div>

        {/* Category Tabs */}
        <Tabs defaultValue="formal" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="formal" className="font-medium">
              Formal Wear
            </TabsTrigger>
            <TabsTrigger value="casual" className="font-medium">
              Casual Wear
            </TabsTrigger>
            <TabsTrigger value="accessories" className="font-medium">
              Accessories
            </TabsTrigger>
          </TabsList>

          <TabsContent value="formal" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-2">Formal Collection</h2>
              <p className="text-muted-foreground">
                Stunning formal wear for weddings, parties, and special celebrations
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {womensProducts.formal.map((product, index) => (
                <ProductCard key={index} {...product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="casual" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-2">Casual Collection</h2>
              <p className="text-muted-foreground">
                Comfortable and stylish everyday wear for the modern Pakistani woman
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {womensProducts.casual.map((product, index) => (
                <ProductCard key={index} {...product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="accessories" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-2">Accessories</h2>
              <p className="text-muted-foreground">
                Complete your look with our beautiful collection of dupattas and accessories
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {womensProducts.accessories.map((product, index) => (
                <ProductCard key={index} {...product} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Featured Section */}
        <div className="mt-16 bg-gradient-card rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl font-bold text-primary mb-4">
              Bridal Collection
            </h3>
            <p className="text-muted-foreground">
              Make your special day unforgettable with our exclusive bridal wear
            </p>
          </div>
          <div className="flex justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-accent hover:text-primary transition-all duration-300">
              Explore Bridal Collection
            </Button>
          </div>
        </div>

        {/* Custom Tailoring CTA */}
        <div className="mt-16 bg-gradient-hero rounded-2xl p-8 text-center text-primary-foreground">
          <h3 className="font-display text-2xl font-bold mb-4">
            Custom Tailoring Available
          </h3>
          <p className="mb-6 opacity-90">
            Get the perfect fit with our professional tailoring services
          </p>
          <Button className="bg-accent text-primary hover:bg-accent/90">
            Learn More About Tailoring
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WomensCollection;