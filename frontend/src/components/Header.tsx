import { Link, useNavigate } from '@tanstack/react-router';
import { ShoppingCart, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '../state/cart';
import LoginButton from './LoginButton';

export default function Header() {
  const navigate = useNavigate();
  const itemCount = useCartStore((state) => state.getTotalItems());

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <img 
            src="/assets/generated/moringa-logo.dim_512x512.png" 
            alt="Moringa Logo" 
            className="h-10 w-10 object-contain"
          />
          <span className="text-xl font-semibold text-foreground">Pure Moringa</span>
        </Link>

        <nav className="flex items-center gap-4">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate({ to: '/cart' })}
            className="relative"
          >
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
                {itemCount}
              </span>
            )}
          </Button>
          <Link to="/admin" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Admin
          </Link>
          <LoginButton />
        </nav>
      </div>
    </header>
  );
}
