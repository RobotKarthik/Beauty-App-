import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { Product } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Link to={`/products/${product.id}`} className={cn("block group", className)}>
      <div className="card-elegant">
        <div className="aspect-square overflow-hidden bg-gradient-blush">
          <img
            src={product.image_url || '/placeholder.svg'}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        
        <div className="p-4 space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            {product.brand?.name}
          </p>
          
          <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="text-sm font-medium">
                {product.average_rating?.toFixed(1) || '0.0'}
              </span>
              <span className="text-xs text-muted-foreground">
                ({product.review_count || 0})
              </span>
            </div>
            
            <p className="font-semibold text-foreground">
              ₹{product.price?.toFixed(0)}
            </p>
          </div>
          
          {product.shades && product.shades.length > 0 && (
            <div className="flex items-center gap-1 pt-2">
              {product.shades.slice(0, 5).map((shade) => (
                <div
                  key={shade.id}
                  className="h-4 w-4 rounded-full border border-white shadow-sm"
                  style={{ backgroundColor: shade.hex_color }}
                  title={shade.name}
                />
              ))}
              {product.shades.length > 5 && (
                <span className="text-xs text-muted-foreground ml-1">
                  +{product.shades.length - 5}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
