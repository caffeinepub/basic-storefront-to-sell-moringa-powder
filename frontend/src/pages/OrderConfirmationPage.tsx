import { useNavigate, useSearch } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function OrderConfirmationPage() {
  const navigate = useNavigate();
  const search = useSearch({ from: '/confirmation' }) as { orderId?: string };
  const orderId = search?.orderId || 'N/A';

  return (
    <div className="container max-w-2xl py-16">
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
            <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-500" />
          </div>
          <CardTitle className="text-3xl">Order Confirmed!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <p className="text-muted-foreground">
            Thank you for your order. We've received your purchase and will process it shortly.
          </p>
          
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm text-muted-foreground mb-1">Order ID</p>
            <p className="font-mono font-semibold text-lg">{orderId}</p>
          </div>

          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              You will receive a confirmation email with your order details and tracking information 
              once your order ships.
            </p>
            <p>
              If you have any questions, please contact our support team with your order ID.
            </p>
          </div>

          <div className="flex gap-3 justify-center pt-4">
            <Button onClick={() => navigate({ to: '/' })}>
              Continue Shopping
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: '/admin' })}>
              View Orders
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
