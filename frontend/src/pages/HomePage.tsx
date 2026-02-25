import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Leaf, Heart, Zap, Shield, ShoppingCart } from 'lucide-react';
import { useCartStore } from '../state/cart';
import { toast } from 'sonner';

const PRODUCT = {
  id: 'moringa-powder-250g',
  name: 'Organic Moringa Powder',
  description: 'Premium quality moringa powder from sustainably sourced moringa leaves',
  price: 24.99,
  weight: '250g',
};

const BENEFITS = [
  { icon: Leaf, title: 'Rich in Nutrients', description: 'Packed with vitamins A, C, and E' },
  { icon: Heart, title: 'Supports Wellness', description: 'Natural antioxidants and minerals' },
  { icon: Zap, title: 'Energy Boost', description: 'Natural source of sustained energy' },
  { icon: Shield, title: 'Immune Support', description: 'Helps strengthen immune system' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem({
      id: PRODUCT.id,
      name: PRODUCT.name,
      price: PRODUCT.price,
      quantity: 1,
    });
    toast.success('Added to cart!', {
      description: `${PRODUCT.name} has been added to your cart.`,
      action: {
        label: 'View Cart',
        onClick: () => navigate({ to: '/cart' }),
      },
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-muted/50 to-background">
        <div className="container py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="w-fit">100% Organic</Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Pure Moringa Powder
              </h1>
              <p className="text-lg text-muted-foreground">
                Experience the power of nature's most nutrient-dense superfood. 
                Our premium moringa powder is carefully harvested and processed to preserve 
                maximum nutritional value.
              </p>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold">${PRODUCT.price}</span>
                <span className="text-muted-foreground">/ {PRODUCT.weight}</span>
              </div>
              <Button size="lg" onClick={handleAddToCart} className="gap-2">
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </Button>
            </div>
            <div className="relative aspect-video md:aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/assets/generated/moringa-hero.dim_1600x900.png"
                alt="Organic Moringa Powder"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Our Moringa?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the incredible health benefits of this ancient superfood
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
                  <CardContent className="pt-6">
                    <div className="mb-4 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Details Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl">
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold mb-6">Product Details</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Our Organic Moringa Powder is made from carefully selected moringa leaves, 
                  harvested at peak freshness and gently dried to preserve their nutritional integrity.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 my-6">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">Ingredients</h3>
                    <p className="text-sm">100% Organic Moringa Oleifera Leaf Powder</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">Suggested Use</h3>
                    <p className="text-sm">Mix 1-2 teaspoons into smoothies, juices, or water daily</p>
                  </div>
                </div>
                <p>
                  <strong className="text-foreground">Storage:</strong> Keep in a cool, dry place away from direct sunlight.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Health?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have made moringa part of their daily wellness routine.
          </p>
          <Button size="lg" variant="secondary" onClick={handleAddToCart} className="gap-2">
            <ShoppingCart className="h-5 w-5" />
            Add to Cart - ${PRODUCT.price}
          </Button>
        </div>
      </section>
    </div>
  );
}
