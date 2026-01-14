import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Star, Shield, ShieldCheck, ShieldX, Edit, CreditCard } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { mockProviders, mockProviderServices, mockBookings, mockReviews } from '@/lib/mock-data';

export default function ProviderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const provider = mockProviders.find(p => p.id === id);
  const providerServices = mockProviderServices.filter(ps => ps.providerId === id);
  const providerBookings = mockBookings.filter(b => b.providerId === id).slice(0, 5);
  const providerReviews = mockReviews.filter(r => r.providerId === id);

  if (!provider) {
    return (
      <div className="page-container">
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold mb-2">Provider not found</h2>
          <Button onClick={() => navigate('/admin/providers')}>Back to Providers</Button>
        </div>
      </div>
    );
  }

  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: providerReviews.filter((r) => r.rating === rating).length,
    percentage: providerReviews.length > 0
      ? Math.round((providerReviews.filter((r) => r.rating === rating).length / providerReviews.length) * 100)
      : 0,
  }));

  return (
    <div className="page-container">
      <PageHeader
        title={provider.name}
        breadcrumbs={[
          { label: 'Providers', href: '/admin/providers' },
          { label: provider.name },
        ]}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate('/admin/providers')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            {provider.verified ? (
              <Button variant="destructive">
                <ShieldX className="h-4 w-4 mr-2" />
                Revoke Verification
              </Button>
            ) : (
              <Button className="bg-success hover:bg-success/90">
                <ShieldCheck className="h-4 w-4 mr-2" />
                Verify Provider
              </Button>
            )}
          </div>
        }
      />

      <div className="detail-layout">
        {/* Main Content */}
        <div className="detail-main">
          {/* Provider Profile Card */}
          <div className="card-elevated">
            <div className="flex items-start gap-6">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                  {provider.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h2 className="text-xl font-semibold">{provider.name}</h2>
                  <StatusBadge
                    status={provider.verified ? 'success' : 'warning'}
                    label={provider.verified ? 'Verified' : 'Pending'}
                  />
                  <StatusBadge
                    status={provider.active ? 'info' : 'muted'}
                    label={provider.active ? 'Active' : 'Inactive'}
                  />
                </div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < Math.round(provider.rating) ? 'text-warning fill-warning' : 'text-muted'}`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">
                    {provider.rating.toFixed(1)} ({provider.reviewCount} reviews)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    {provider.email}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    {provider.phone1}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {provider.address}, {provider.city}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <CreditCard className="h-4 w-4" />
                    CNIC: {provider.cnic}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    Joined {provider.createdAt}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Services Offered */}
          <div className="card-elevated">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Services Offered</h3>
              <Link to="/admin/provider-services" className="text-sm text-primary hover:underline">
                Manage Services
              </Link>
            </div>
            {providerServices.length === 0 ? (
              <p className="text-muted-foreground text-sm">No services listed</p>
            ) : (
              <div className="space-y-3">
                {providerServices.map((service) => (
                  <div
                    key={service.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border"
                  >
                    <div>
                      <p className="font-medium">{service.serviceName}</p>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {service.description}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">PKR {service.price.toLocaleString()}</p>
                      <StatusBadge
                        status={service.active ? 'success' : 'muted'}
                        label={service.active ? 'Active' : 'Disabled'}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Bookings */}
          <div className="card-elevated">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Bookings</h3>
              <Link to="/admin/bookings" className="text-sm text-primary hover:underline">
                View All
              </Link>
            </div>
            {providerBookings.length === 0 ? (
              <p className="text-muted-foreground text-sm">No bookings found</p>
            ) : (
              <div className="space-y-3">
                {providerBookings.map((booking) => (
                  <Link
                    key={booking.id}
                    to={`/admin/bookings/${booking.id}`}
                    className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div>
                      <p className="font-medium">{booking.serviceName}</p>
                      <p className="text-sm text-muted-foreground">
                        {booking.userName} • {booking.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">PKR {booking.amount.toLocaleString()}</p>
                      <StatusBadge
                        status={
                          booking.status === 'completed' ? 'success' :
                          booking.status === 'cancelled' ? 'danger' :
                          booking.status === 'pending' ? 'warning' : 'info'
                        }
                        label={booking.status}
                      />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="detail-sidebar">
          {/* Stats Card */}
          <div className="card-elevated">
            <h3 className="text-lg font-semibold mb-4">Statistics</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Bookings</span>
                <span className="font-semibold">{mockBookings.filter(b => b.providerId === id).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Completed</span>
                <span className="font-semibold text-success">
                  {mockBookings.filter(b => b.providerId === id && b.status === 'completed').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Earnings</span>
                <span className="font-semibold">
                  PKR {mockBookings.filter(b => b.providerId === id && b.status === 'completed')
                    .reduce((sum, b) => sum + (b.providerEarning || b.amount), 0).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Services</span>
                <span className="font-semibold">{providerServices.length}</span>
              </div>
            </div>
          </div>

          {/* Rating Breakdown */}
          <div className="card-elevated">
            <h3 className="text-lg font-semibold mb-4">Rating Breakdown</h3>
            <div className="text-center mb-4">
              <div className="text-4xl font-bold text-primary">{provider.rating.toFixed(1)}</div>
              <div className="flex items-center justify-center mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < Math.round(provider.rating) ? 'text-warning fill-warning' : 'text-muted'}`}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-1">{provider.reviewCount} reviews</p>
            </div>
            <div className="space-y-2">
              {ratingDistribution.map(({ rating, count, percentage }) => (
                <div key={rating} className="flex items-center gap-2">
                  <span className="text-sm w-3">{rating}</span>
                  <Star className="h-3 w-3 text-warning fill-warning" />
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-warning rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-8">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Verification Status */}
          <div className="card-elevated">
            <h3 className="text-lg font-semibold mb-4">Verification</h3>
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                provider.verified ? 'bg-success/10' : 'bg-warning/10'
              }`}>
                <Shield className={`h-6 w-6 ${provider.verified ? 'text-success' : 'text-warning'}`} />
              </div>
              <div>
                <p className="font-medium">
                  {provider.verified ? 'Verified Provider' : 'Pending Verification'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {provider.verified ? 'Documents verified' : 'Awaiting document review'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
