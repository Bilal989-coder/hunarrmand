import React, { useState } from 'react';
import { Eye, XCircle, Calendar, DollarSign, CheckCircle, Clock } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/common/DataTable';
import { StatusBadge, getBookingStatusType, formatBookingStatus } from '@/components/common/StatusBadge';
import { StatCard } from '@/components/common/StatCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { mockBookings, calculateCommission } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import type { Booking, BookingStatus } from '@/types';

const bookingStatuses: BookingStatus[] = ['pending', 'accepted', 'in_progress', 'completed', 'cancelled', 'rejected'];

export default function BookingsPage() {
  const [bookings, setBookings] = useState(mockBookings);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('');
  const [paymentFilter, setPaymentFilter] = useState<string>('all');
  const { toast } = useToast();

  // Calculate stats
  const completedBookings = bookings.filter(b => b.status === 'completed');
  const totalCommission = completedBookings.reduce((sum, b) => sum + (b.commissionAmount || 0), 0);
  const pendingPayments = completedBookings.filter(b => !b.isPaid);
  const pendingCommission = pendingPayments.reduce((sum, b) => sum + (b.commissionAmount || 0), 0);
  const totalRevenue = completedBookings.reduce((sum, b) => sum + b.amount, 0);

  const filteredBookings = bookings.filter((booking) => {
    if (statusFilter !== 'all' && booking.status !== statusFilter) return false;
    if (dateFilter && booking.date !== dateFilter) return false;
    if (paymentFilter !== 'all') {
      if (booking.status !== 'completed') return false;
      if (paymentFilter === 'paid' && !booking.isPaid) return false;
      if (paymentFilter === 'unpaid' && booking.isPaid) return false;
    }
    return true;
  });

  const handleViewBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setViewDialogOpen(true);
  };

  const handleCancelBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setCancelReason('');
    setCancelDialogOpen(true);
  };

  const handleConfirmCancel = () => {
    if (!selectedBooking) return;
    setBookings((prev) =>
      prev.map((b) =>
        b.id === selectedBooking.id
          ? { ...b, status: 'cancelled' as BookingStatus, notes: cancelReason || undefined }
          : b
      )
    );
    toast({ title: 'Booking cancelled', description: 'The booking has been cancelled successfully.' });
    setCancelDialogOpen(false);
  };

  const handleMarkComplete = (booking: Booking) => {
    const { rate, commission, providerEarning } = calculateCommission(booking.amount);
    setBookings((prev) =>
      prev.map((b) =>
        b.id === booking.id
          ? { 
              ...b, 
              status: 'completed' as BookingStatus,
              commissionRate: rate,
              commissionAmount: commission,
              providerEarning,
            }
          : b
      )
    );
    toast({ 
      title: 'Booking completed', 
      description: `Commission of PKR ${commission.toLocaleString()} (${rate}%) deducted.` 
    });
  };

  const handleMarkPaid = (booking: Booking) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === booking.id
          ? { ...b, isPaid: true, paidAt: new Date().toISOString().split('T')[0] }
          : b
      )
    );
    toast({ title: 'Payment marked', description: 'Provider payment has been recorded.' });
  };

  const formatCurrency = (value: number) => `PKR ${value.toLocaleString()}`;

  const columns = [
    { key: 'id', header: 'ID', sortable: true },
    { key: 'userName', header: 'User', sortable: true },
    { key: 'providerName', header: 'Provider', sortable: true },
    { key: 'serviceName', header: 'Service', sortable: true },
    {
      key: 'date',
      header: 'Date/Time',
      sortable: true,
      render: (booking: Booking) => (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>{booking.date} {booking.time}</span>
        </div>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      sortable: true,
      render: (booking: Booking) => (
        <div>
          <span className="font-medium">{formatCurrency(booking.amount)}</span>
          {booking.status === 'completed' && booking.commissionAmount && (
            <p className="text-xs text-muted-foreground">
              -{formatCurrency(booking.commissionAmount)} ({booking.commissionRate}%)
            </p>
          )}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (booking: Booking) => (
        <div className="flex flex-col gap-1">
          <StatusBadge
            status={getBookingStatusType(booking.status)}
            label={formatBookingStatus(booking.status)}
          />
          {booking.status === 'completed' && (
            <Badge variant={booking.isPaid ? 'default' : 'outline'} className="text-xs w-fit">
              {booking.isPaid ? 'Paid' : 'Unpaid'}
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (booking: Booking) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => handleViewBooking(booking)}
          >
            <Eye className="h-4 w-4" />
          </Button>
          {booking.status === 'in_progress' && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleMarkComplete(booking)}
              title="Mark as Complete"
            >
              <CheckCircle className="h-4 w-4 text-success" />
            </Button>
          )}
          {booking.status === 'completed' && !booking.isPaid && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleMarkPaid(booking)}
              title="Mark as Paid"
            >
              <DollarSign className="h-4 w-4 text-primary" />
            </Button>
          )}
          {booking.status !== 'cancelled' && booking.status !== 'completed' && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleCancelBooking(booking)}
            >
              <XCircle className="h-4 w-4 text-destructive" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  const filters = (
    <>
      <Select value={statusFilter} onValueChange={setStatusFilter}>
        <SelectTrigger className="w-36">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          {bookingStatuses.map((status) => (
            <SelectItem key={status} value={status}>
              {formatBookingStatus(status)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={paymentFilter} onValueChange={setPaymentFilter}>
        <SelectTrigger className="w-36">
          <SelectValue placeholder="Payment" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Payments</SelectItem>
          <SelectItem value="paid">Paid</SelectItem>
          <SelectItem value="unpaid">Unpaid</SelectItem>
        </SelectContent>
      </Select>
      <Input
        type="date"
        value={dateFilter}
        onChange={(e) => setDateFilter(e.target.value)}
        className="w-40"
      />
    </>
  );

  return (
    <div className="page-container">
      <PageHeader
        title="Bookings"
        description="View and manage all service bookings"
      />

      {/* Commission Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          subtitle="From completed bookings"
          icon={DollarSign}
          iconColor="success"
        />
        <StatCard
          title="Total Commission"
          value={formatCurrency(totalCommission)}
          subtitle="Platform earnings"
          icon={DollarSign}
          iconColor="primary"
        />
        <StatCard
          title="Pending Payouts"
          value={formatCurrency(pendingCommission)}
          subtitle={`${pendingPayments.length} bookings unpaid`}
          icon={Clock}
          iconColor="warning"
        />
        <StatCard
          title="Completed Bookings"
          value={completedBookings.length}
          subtitle="With commission tracked"
          icon={CheckCircle}
          iconColor="accent"
        />
      </div>

      <DataTable
        data={filteredBookings}
        columns={columns}
        searchKey="userName"
        searchPlaceholder="Search by user..."
        filters={filters}
        emptyMessage="No bookings found"
      />

      {/* View Booking Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">{selectedBooking.id}</span>
                <StatusBadge
                  status={getBookingStatusType(selectedBooking.status)}
                  label={formatBookingStatus(selectedBooking.status)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">User</p>
                  <p className="font-medium">{selectedBooking.userName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Provider</p>
                  <p className="font-medium">{selectedBooking.providerName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Service</p>
                  <p className="font-medium">{selectedBooking.serviceName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Amount</p>
                  <p className="font-medium">{formatCurrency(selectedBooking.amount)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-medium">{selectedBooking.date}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Time</p>
                  <p className="font-medium">{selectedBooking.time}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-muted-foreground">Address</p>
                  <p className="font-medium">{selectedBooking.address}</p>
                </div>
                {selectedBooking.notes && (
                  <div className="col-span-2">
                    <p className="text-muted-foreground">Notes</p>
                    <p className="font-medium">{selectedBooking.notes}</p>
                  </div>
                )}
              </div>

              {/* Commission Details */}
              {selectedBooking.status === 'completed' && selectedBooking.commissionAmount && (
                <>
                  <div className="border-t border-border pt-4">
                    <h4 className="font-semibold mb-3">Commission Details</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Commission Rate</p>
                        <p className="font-medium">{selectedBooking.commissionRate}%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Commission Amount</p>
                        <p className="font-medium text-primary">{formatCurrency(selectedBooking.commissionAmount)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Provider Earning</p>
                        <p className="font-medium text-success">{formatCurrency(selectedBooking.providerEarning || 0)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Payment Status</p>
                        <Badge variant={selectedBooking.isPaid ? 'default' : 'outline'}>
                          {selectedBooking.isPaid ? `Paid on ${selectedBooking.paidAt}` : 'Pending'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Cancel Booking Dialog */}
      <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel Booking</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-muted-foreground">
              Are you sure you want to cancel booking <span className="font-medium text-foreground">{selectedBooking?.id}</span>?
            </p>
            <div className="space-y-2">
              <Label htmlFor="reason">Reason (optional)</Label>
              <Textarea
                id="reason"
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="Enter cancellation reason..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCancelDialogOpen(false)}>
              Keep Booking
            </Button>
            <Button variant="destructive" onClick={handleConfirmCancel}>
              Cancel Booking
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
