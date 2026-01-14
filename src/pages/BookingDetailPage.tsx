import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, User, Wrench, MapPin, Calendar, Clock, DollarSign, CheckCircle, XCircle, AlertCircle, Play } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { mockBookings, mockUsers, mockProviders } from '@/lib/mock-data';

const statusSteps = ['pending', 'accepted', 'in_progress', 'completed'];

export default function BookingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const booking = mockBookings.find(b => b.id === id);
  const user = booking ? mockUsers.find(u => u.id === booking.userId) : null;
  const provider = booking ? mockProviders.find(p => p.id === booking.providerId) : null;

  if (!booking) {
    return (
      <div className="page-container">
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold mb-2">Booking not found</h2>
          <Button onClick={() => navigate('/admin/bookings')}>Back to Bookings</Button>
        </div>
      </div>
    );
  }

  const currentStepIndex = statusSteps.indexOf(booking.status);
  const isCancelled = booking.status === 'cancelled' || booking.status === 'rejected';

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-5 w-5 text-success" />;
      case 'cancelled': return <XCircle className="h-5 w-5 text-destructive" />;
      case 'rejected': return <XCircle className="h-5 w-5 text-destructive" />;
      case 'in_progress': return <Play className="h-5 w-5 text-primary" />;
      default: return <AlertCircle className="h-5 w-5 text-warning" />;
    }
  };

  return (
    <div className="page-container">
      <PageHeader
        title={`Booking ${booking.id}`}
        breadcrumbs={[
          { label: 'Bookings', href: '/admin/bookings' },
          { label: booking.id },
        ]}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate('/admin/bookings')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            {booking.status === 'pending' && (
              <>
                <Button variant="destructive">Cancel Booking</Button>
                <Button className="bg-success hover:bg-success/90">Accept</Button>
              </>
            )}
            {booking.status === 'in_progress' && (
              <Button className="bg-success hover:bg-success/90">Mark Complete</Button>
            )}
          </div>
        }
      />

      <div className="detail-layout">
        {/* Main Content */}
        <div className="detail-main">
          {/* Booking Overview */}
          <div className="card-elevated">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold mb-1">{booking.serviceName}</h2>
                <p className="text-muted-foreground">{booking.id}</p>
              </div>
              <StatusBadge
                status={
                  booking.status === 'completed' ? 'success' :
                  booking.status === 'cancelled' || booking.status === 'rejected' ? 'danger' :
                  booking.status === 'pending' ? 'warning' : 'info'
                }
                label={booking.status.replace('_', ' ')}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* User */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">Customer</p>
                <Link
                  to={`/admin/users/${booking.userId}`}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{booking.userName}</p>
                    <p className="text-sm text-muted-foreground">{user?.phone || 'N/A'}</p>
                  </div>
                </Link>
              </div>

              {/* Provider */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">Provider</p>
                <Link
                  to={`/admin/providers/${booking.providerId}`}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Wrench className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{booking.providerName}</p>
                    <p className="text-sm text-muted-foreground">{provider?.phone1 || 'N/A'}</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Booking Details */}
          <div className="card-elevated">
            <h3 className="text-lg font-semibold mb-4">Booking Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">{booking.date}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-medium">{booking.time}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:col-span-2">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium">{booking.address}</p>
                </div>
              </div>
              {booking.notes && (
                <div className="sm:col-span-2">
                  <p className="text-sm text-muted-foreground mb-1">Notes</p>
                  <p className="text-sm bg-muted rounded-lg p-3">{booking.notes}</p>
                </div>
              )}
            </div>
          </div>

          {/* Status Timeline */}
          <div className="card-elevated">
            <h3 className="text-lg font-semibold mb-4">Status Timeline</h3>
            <div className="status-timeline">
              {isCancelled ? (
                <>
                  <div className="status-timeline-item completed">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium">Booking Created</p>
                      <span className="text-xs text-muted-foreground">{booking.createdAt}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Booking was created</p>
                  </div>
                  <div className="status-timeline-item active">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-destructive">
                        {booking.status === 'cancelled' ? 'Cancelled' : 'Rejected'}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">{booking.notes || 'No reason provided'}</p>
                  </div>
                </>
              ) : (
                statusSteps.map((step, index) => {
                  const isCompleted = index < currentStepIndex;
                  const isCurrent = index === currentStepIndex;
                  return (
                    <div
                      key={step}
                      className={`status-timeline-item ${isCompleted ? 'completed' : isCurrent ? 'active' : ''}`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <p className={`font-medium capitalize ${!isCompleted && !isCurrent ? 'text-muted-foreground' : ''}`}>
                          {step.replace('_', ' ')}
                        </p>
                        {isCurrent && <StatusBadge status="info" label="Current" />}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {index === 0 && 'Waiting for provider acceptance'}
                        {index === 1 && 'Provider accepted the booking'}
                        {index === 2 && 'Service is being provided'}
                        {index === 3 && 'Service completed successfully'}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="detail-sidebar">
          {/* Payment Summary */}
          <div className="card-elevated">
            <h3 className="text-lg font-semibold mb-4">Payment Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Service Amount</span>
                <span className="font-medium">PKR {booking.amount.toLocaleString()}</span>
              </div>
              {booking.commissionRate && (
                <>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Commission ({booking.commissionRate}%)</span>
                    <span className="font-medium text-destructive">
                      - PKR {(booking.commissionAmount || 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="border-t border-border pt-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Provider Earning</span>
                      <span className="font-semibold text-success">
                        PKR {(booking.providerEarning || 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </>
              )}
              <div className="border-t border-border pt-3">
                <div className="flex justify-between text-lg">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-primary">PKR {booking.amount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Status */}
          {booking.status === 'completed' && (
            <div className="card-elevated">
              <h3 className="text-lg font-semibold mb-4">Payment Status</h3>
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  booking.isPaid ? 'bg-success/10' : 'bg-warning/10'
                }`}>
                  <DollarSign className={`h-6 w-6 ${booking.isPaid ? 'text-success' : 'text-warning'}`} />
                </div>
                <div>
                  <p className="font-medium">
                    {booking.isPaid ? 'Payment Settled' : 'Payment Pending'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {booking.isPaid ? `Paid on ${booking.paidAt}` : 'Awaiting settlement'}
                  </p>
                </div>
              </div>
              {!booking.isPaid && (
                <Button className="w-full mt-4 bg-success hover:bg-success/90">
                  Mark as Paid
                </Button>
              )}
            </div>
          )}

          {/* Quick Actions */}
          <div className="card-elevated">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to={`/admin/users/${booking.userId}`}>
                  <User className="h-4 w-4 mr-2" />
                  View Customer
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to={`/admin/providers/${booking.providerId}`}>
                  <Wrench className="h-4 w-4 mr-2" />
                  View Provider
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
