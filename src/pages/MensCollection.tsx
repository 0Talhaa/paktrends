import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import mensKurta from "@/assets/mens-kurta.jpg";

const MensCollection = () => {
  const mensProducts = {
    formal: [
      {
        name: "Premium Embroidered Kurta",
        price: 4500,
        image: mensKurta,
      },
      {
        name: "Designer Sherwani",
        price: 12000,
        originalPrice: 15000,
        image: mensKurta,
        isOnSale: true,
      },
      {
        name: "Classic White Kurta",
        price: 3200,
        image: mensKurta,
      },
      {
        name: "Formal Kurta with Waistcoat",
        price: 6500,
        image: mensKurta,
        isNew: true,
      },
    ],
    casual: [
      {
        name: "Cotton Casual Kurta",
        price: 2800,
        image: mensKurta,
      },
      {
        name: "Linen Summer Kurta",
        price: 3500,
        image: mensKurta,
        isNew: true,
      },
      {
        name: "Printed Casual Shirt",
        price: 2200,
        image: mensKurta,
      },
      {
        name: "Traditional Waistcoat",
        price: 1800,
        originalPrice: 2500,
        image: mensKurta,
        isOnSale: true,
      },
    ],
    traditional: [
      {
        name: "Handloom Kurta",
        price: 5200,
        image: mensKurta,
      },
      {
        name: "Silk Traditional Kurta",
        price: 7800,
        image: mensKurta,
        isNew: true,
      },
      {
        name: "Block Print Kurta",
        price: 4200,
        image: mensKurta,
      },
      {
        name: "Ajrak Print Kurta",
        price: 3800,
        image: mensKurta,
      },
    ],
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-accent text-primary font-medium">
            Men's Fashion
          </Badge>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
            Men's Collection
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our comprehensive range of men's Pakistani fashion. From formal occasions 
            to casual wear, find the perfect style for every moment.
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
            <TabsTrigger value="traditional" className="font-medium">
              Traditional
            </TabsTrigger>
          </TabsList>

          <TabsContent value="formal" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-2">Formal Collection</h2>
              <p className="text-muted-foreground">
                Elegant formal wear for special occasions and professional settings
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mensProducts.formal.map((product, index) => (
                <ProductCard key={index} {...product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="casual" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-2">Casual Collection</h2>
              <p className="text-muted-foreground">
                Comfortable and stylish everyday wear for modern men
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mensProducts.casual.map((product, index) => (
                <ProductCard key={index} {...product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="traditional" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-2">Traditional Collection</h2>
              <p className="text-muted-foreground">
                Authentic Pakistani designs celebrating our rich cultural heritage
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mensProducts.traditional.map((product, index) => (
                <ProductCard key={index} {...product} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Size Guide CTA */}
        <div className="mt-16 bg-soft-beige rounded-2xl p-8 text-center">
          <h3 className="font-display text-2xl font-bold text-primary mb-4">
            Need Help with Sizing?
          </h3>
          <p className="text-muted-foreground mb-6">
            Check our comprehensive size guide to find your perfect fit
          </p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-accent hover:text-primary transition-all duration-300">
            View Size Guide
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MensCollection;