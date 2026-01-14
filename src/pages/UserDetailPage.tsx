import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Star, Ban, CheckCircle, Edit } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { mockUsers, mockBookings, mockReviews } from '@/lib/mock-data';

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const user = mockUsers.find(u => u.id === id);
  const userBookings = mockBookings.filter(b => b.userId === id).slice(0, 5);
  const userReviews = mockReviews.filter(r => r.userId === id);

  if (!user) {
    return (
      <div className="page-container">
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold mb-2">User not found</h2>
          <Button onClick={() => navigate('/admin/users')}>Back to Users</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <PageHeader
        title={user.name}
        breadcrumbs={[
          { label: 'Users', href: '/admin/users' },
          { label: user.name },
        ]}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate('/admin/users')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            {user.status === 'active' ? (
              <Button variant="destructive">
                <Ban className="h-4 w-4 mr-2" />
                Block User
              </Button>
            ) : (
              <Button variant="default">
                <CheckCircle className="h-4 w-4 mr-2" />
                Unblock User
              </Button>
            )}
          </div>
        }
      />

      <div className="detail-layout">
        {/* Main Content */}
        <div className="detail-main">
          {/* User Profile Card */}
          <div className="card-elevated">
            <div className="flex items-start gap-6">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-xl font-semibold">{user.name}</h2>
                  <StatusBadge
                    status={user.status === 'active' ? 'success' : 'danger'}
                    label={user.status === 'active' ? 'Active' : 'Blocked'}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    {user.email}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    {user.phone}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {user.city}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    Joined {user.createdAt}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="card-elevated">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Bookings</h3>
              <Link to="/admin/bookings" className="text-sm text-primary hover:underline">
                View All
              </Link>
            </div>
            {userBookings.length === 0 ? (
              <p className="text-muted-foreground text-sm">No bookings found</p>
            ) : (
              <div className="space-y-3">
                {userBookings.map((booking) => (
                  <Link
                    key={booking.id}
                    to={`/admin/bookings/${booking.id}`}
                    className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div>
                      <p className="font-medium">{booking.serviceName}</p>
                      <p className="text-sm text-muted-foreground">
                        {booking.providerName} • {booking.date}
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
                <span className="font-semibold">{mockBookings.filter(b => b.userId === id).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Reviews Given</span>
                <span className="font-semibold">{userReviews.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Spent</span>
                <span className="font-semibold">
                  PKR {mockBookings.filter(b => b.userId === id && b.status === 'completed')
                    .reduce((sum, b) => sum + b.amount, 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Reviews Given */}
          <div className="card-elevated">
            <h3 className="text-lg font-semibold mb-4">Reviews Given</h3>
            {userReviews.length === 0 ? (
              <p className="text-muted-foreground text-sm">No reviews yet</p>
            ) : (
              <div className="space-y-3">
                {userReviews.slice(0, 3).map((review) => (
                  <div key={review.id} className="p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${i < review.rating ? 'text-warning fill-warning' : 'text-muted'}`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{review.comment}</p>
                    <p className="text-xs text-muted-foreground mt-1">{review.providerName}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
