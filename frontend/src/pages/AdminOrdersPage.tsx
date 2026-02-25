import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useListOrders } from '../hooks/useQueries';
import AccessDeniedScreen from '../components/AccessDeniedScreen';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Package, Calendar, User, DollarSign } from 'lucide-react';

export default function AdminOrdersPage() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched: profileFetched } = useGetCallerUserProfile();
  const { data: orders, isLoading: ordersLoading, error } = useListOrders();

  const isAuthenticated = !!identity;

  // Wait for profile to be fetched before showing access denied
  if (!isAuthenticated || (!profileLoading && profileFetched && userProfile === null)) {
    return <AccessDeniedScreen message="Please log in to access the admin panel." />;
  }

  // Show loading state while checking authentication
  if (profileLoading || !profileFetched) {
    return (
      <div className="container max-w-6xl py-16">
        <Skeleton className="h-10 w-64 mb-8" />
        <div className="space-y-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  // Handle authorization error
  if (error) {
    const errorMessage = error instanceof Error ? error.message : 'An error occurred';
    if (errorMessage.includes('Unauthorized') || errorMessage.includes('admin')) {
      return <AccessDeniedScreen message="You need admin privileges to access this page." />;
    }
  }

  return (
    <div className="container max-w-6xl py-8 md:py-16">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Order Management</h1>
        <p className="text-muted-foreground">View and manage all customer orders</p>
      </div>

      {ordersLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      ) : error ? (
        <Card>
          <CardContent className="pt-6 text-center text-destructive">
            <p>Failed to load orders: {error instanceof Error ? error.message : 'Unknown error'}</p>
          </CardContent>
        </Card>
      ) : !orders || orders.length === 0 ? (
        <Card>
          <CardContent className="pt-16 pb-16 text-center">
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-muted flex items-center justify-center">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-2">No orders yet</h2>
            <p className="text-muted-foreground">Orders will appear here once customers start purchasing.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg font-mono">{order.id}</CardTitle>
                    <Badge variant="secondary" className="mt-2">
                      {order.status}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <DollarSign className="h-4 w-4" />
                      <span className="font-semibold text-foreground text-lg">
                        ${(Number(order.totalAmount) / 100).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <User className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Customer</p>
                        <p className="font-medium">{order.customerName}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <Package className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Items</p>
                        {order.items.map((item, idx) => (
                          <p key={idx} className="font-medium text-sm">{item}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
