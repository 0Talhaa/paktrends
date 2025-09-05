import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  isNew?: boolean;
  isOnSale?: boolean;
  className?: string;
}

const ProductCard = ({ 
  name, 
  price, 
  originalPrice, 
  image, 
  isNew, 
  isOnSale,
  className 
}: ProductCardProps) => {
  return (
    <Card className={cn("group overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 transform hover:-translate-y-1", className)}>
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && (
            <Badge className="bg-accent text-primary font-medium">
              New
            </Badge>
          )}
          {isOnSale && (
            <Badge className="bg-destructive text-destructive-foreground font-medium">
              Sale
            </Badge>
          )}
        </div>
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary hover:text-primary-foreground"
        >
          <Heart className="w-4 h-4" />
        </Button>
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-medium text-foreground mb-2 line-clamp-2">{name}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-primary">
              Rs. {price.toLocaleString()}
            </span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                Rs. {originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
        <Button 
          className="w-full mt-3 bg-primary text-primary-foreground hover:bg-accent hover:text-primary transition-all duration-300"
          size="sm"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;