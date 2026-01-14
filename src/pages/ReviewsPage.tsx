import React, { useState } from 'react';
import { Eye, EyeOff, Trash2, Star } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/common/DataTable';
import { StatusBadge } from '@/components/common/StatusBadge';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { Button } from '@/components/ui/button';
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
} from '@/components/ui/dialog';
import { mockReviews, mockProviders } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import type { Review } from '@/types';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(mockReviews);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    reviewId: string;
    action: 'hide' | 'unhide' | 'delete';
    title: string;
    description: string;
  }>({ open: false, reviewId: '', action: 'hide', title: '', description: '' });
  const [ratingFilter, setRatingFilter] = useState<string>('all');
  const [providerFilter, setProviderFilter] = useState<string>('all');
  const { toast } = useToast();

  const providers = mockProviders;

  const filteredReviews = reviews.filter((review) => {
    if (ratingFilter !== 'all' && review.rating !== parseInt(ratingFilter)) return false;
    if (providerFilter !== 'all' && review.providerId !== providerFilter) return false;
    return true;
  });

  // Analytics
  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 'N/A';

  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((r) => r.rating === rating).length,
    percentage: reviews.length > 0
      ? Math.round((reviews.filter((r) => r.rating === rating).length / reviews.length) * 100)
      : 0,
  }));

  const handleViewReview = (review: Review) => {
    setSelectedReview(review);
    setViewDialogOpen(true);
  };

  const handleHideToggle = (review: Review) => {
    setConfirmDialog({
      open: true,
      reviewId: review.id,
      action: review.hidden ? 'unhide' : 'hide',
      title: review.hidden ? 'Unhide Review' : 'Hide Review',
      description: `Are you sure you want to ${review.hidden ? 'unhide' : 'hide'} this review?`,
    });
  };

  const handleDelete = (review: Review) => {
    setConfirmDialog({
      open: true,
      reviewId: review.id,
      action: 'delete',
      title: 'Delete Review',
      description: 'Are you sure you want to delete this review? This action cannot be undone.',
    });
  };

  const handleConfirmAction = () => {
    if (confirmDialog.action === 'delete') {
      setReviews((prev) => prev.filter((r) => r.id !== confirmDialog.reviewId));
      toast({ title: 'Review deleted', description: 'The review has been deleted.' });
    } else {
      setReviews((prev) =>
        prev.map((r) =>
          r.id === confirmDialog.reviewId ? { ...r, hidden: !r.hidden } : r
        )
      );
      toast({
        title: confirmDialog.action === 'hide' ? 'Review hidden' : 'Review visible',
        description: `The review is now ${confirmDialog.action === 'hide' ? 'hidden' : 'visible'}.`,
      });
    }
    setConfirmDialog({ ...confirmDialog, open: false });
  };

  const RatingStars = ({ rating }: { rating: number }) => (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? 'text-warning fill-warning' : 'text-muted'}`}
        />
      ))}
    </div>
  );

  const columns = [
    { key: 'userName', header: 'User', sortable: true },
    { key: 'providerName', header: 'Provider', sortable: true },
    { key: 'serviceName', header: 'Service', sortable: true },
    {
      key: 'rating',
      header: 'Rating',
      sortable: true,
      render: (review: Review) => <RatingStars rating={review.rating} />,
    },
    {
      key: 'comment',
      header: 'Comment',
      render: (review: Review) => (
        <span className="text-muted-foreground line-clamp-1 max-w-xs">{review.comment}</span>
      ),
    },
    {
      key: 'hidden',
      header: 'Visibility',
      render: (review: Review) => (
        <StatusBadge
          status={review.hidden ? 'muted' : 'success'}
          label={review.hidden ? 'Hidden' : 'Visible'}
        />
      ),
    },
    { key: 'createdAt', header: 'Date', sortable: true },
    {
      key: 'actions',
      header: 'Actions',
      render: (review: Review) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => handleViewReview(review)}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => handleHideToggle(review)}
          >
            {review.hidden ? (
              <Eye className="h-4 w-4 text-success" />
            ) : (
              <EyeOff className="h-4 w-4 text-muted-foreground" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => handleDelete(review)}
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  const filters = (
    <>
      <Select value={ratingFilter} onValueChange={setRatingFilter}>
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Rating" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Ratings</SelectItem>
          {[5, 4, 3, 2, 1].map((r) => (
            <SelectItem key={r} value={String(r)}>
              {r} Stars
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={providerFilter} onValueChange={setProviderFilter}>
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Provider" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Providers</SelectItem>
          {providers.map((p) => (
            <SelectItem key={p.id} value={p.id}>
              {p.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reviews"
        description="Manage customer reviews and ratings"
      />

      {/* Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Rating Overview</h3>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">{avgRating}</div>
              <div className="flex items-center justify-center mt-1">
                <RatingStars rating={Math.round(parseFloat(avgRating as string) || 0)} />
              </div>
              <p className="text-sm text-muted-foreground mt-1">{reviews.length} reviews</p>
            </div>
            <div className="flex-1 space-y-2">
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
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Top Reviewed Providers</h3>
          <div className="space-y-3">
            {providers
              .filter((p) => p.reviewCount > 0)
              .sort((a, b) => b.reviewCount - a.reviewCount)
              .slice(0, 4)
              .map((provider) => (
                <div key={provider.id} className="flex items-center justify-between">
                  <span className="font-medium">{provider.name}</span>
                  <div className="flex items-center gap-2">
                    <RatingStars rating={Math.round(provider.rating)} />
                    <span className="text-sm text-muted-foreground">({provider.reviewCount})</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      <DataTable
        data={filteredReviews}
        columns={columns}
        searchKey="userName"
        searchPlaceholder="Search by user..."
        filters={filters}
        emptyMessage="No reviews found"
      />

      {/* View Review Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Review Details</DialogTitle>
          </DialogHeader>
          {selectedReview && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">{selectedReview.userName}</span>
                <RatingStars rating={selectedReview.rating} />
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Provider</p>
                  <p className="font-medium">{selectedReview.providerName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Service</p>
                  <p className="font-medium">{selectedReview.serviceName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Booking ID</p>
                  <p className="font-medium">{selectedReview.bookingId}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-medium">{selectedReview.createdAt}</p>
                </div>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Comment</p>
                <p className="mt-1">{selectedReview.comment}</p>
              </div>
              <StatusBadge
                status={selectedReview.hidden ? 'muted' : 'success'}
                label={selectedReview.hidden ? 'Hidden' : 'Visible'}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirm Dialog */}
      <ConfirmDialog
        open={confirmDialog.open}
        onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}
        title={confirmDialog.title}
        description={confirmDialog.description}
        onConfirm={handleConfirmAction}
        confirmLabel={confirmDialog.action === 'delete' ? 'Delete' : confirmDialog.action === 'hide' ? 'Hide' : 'Unhide'}
        variant={confirmDialog.action === 'delete' ? 'destructive' : 'default'}
      />
    </div>
  );
}
