import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter } from "lucide-react";
import mensKurta from "@/assets/mens-kurta.jpg";
import womensLawn from "@/assets/womens-lawn.jpg";
import dupatta from "@/assets/dupatta.jpg";

const NewArrivals = () => {
  const newProducts = [
    {
      name: "Premium Embroidered Chiffon Suit",
      price: 8500,
      image: womensLawn,
      isNew: true,
    },
    {
      name: "Classic Cotton Kurta with Embroidery",
      price: 4500,
      image: mensKurta,
      isNew: true,
    },
    {
      name: "Handwoven Silk Dupatta",
      price: 3200,
      image: dupatta,
      isNew: true,
    },
    {
      name: "Designer Lawn Collection",
      price: 6800,
      image: womensLawn,
      isNew: true,
    },
    {
      name: "Formal Men's Kurta Set",
      price: 5200,
      image: mensKurta,
      isNew: true,
    },
    {
      name: "Luxury Bridal Dupatta",
      price: 4800,
      image: dupatta,
      isNew: true,
    },
    {
      name: "Summer Lawn Printed Suit",
      price: 7200,
      image: womensLawn,
      isNew: true,
    },
    {
      name: "Traditional Kurta with Waistcoat",
      price: 6500,
      image: mensKurta,
      isNew: true,
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-accent text-primary font-medium">
            Fresh Arrivals
          </Badge>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
            New Arrivals
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our latest collection featuring the newest trends in Pakistani fashion. 
            From elegant formal wear to casual everyday pieces.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 p-4 bg-soft-beige rounded-lg">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-foreground">
              Showing {newProducts.length} new products
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Select defaultValue="newest">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {newProducts.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button size="lg" variant="outline" className="hover:bg-primary hover:text-primary-foreground transition-all duration-300">
            Load More Products
          </Button>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 bg-gradient-hero rounded-2xl p-8 text-center text-primary-foreground">
          <h3 className="font-display text-2xl font-bold mb-4">
            Stay Updated with New Arrivals
          </h3>
          <p className="mb-6 opacity-90">
            Be the first to know about our latest collections and exclusive offers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg border-0 text-primary focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <Button className="bg-accent text-primary hover:bg-accent/90">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewArrivals;