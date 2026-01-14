import React, { useState } from 'react';
import { Eye, CheckCircle, XCircle, Power, PowerOff, Star } from 'lucide-react';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockProviders, mockProviderServices, mockBookings, mockReviews } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import type { Provider } from '@/types';

export default function ProvidersPage() {
  const [providers, setProviders] = useState(mockProviders);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    title: string;
    description: string;
    providerId: string;
    action: 'approve' | 'reject' | 'activate' | 'deactivate';
  }>({ open: false, title: '', description: '', providerId: '', action: 'approve' });
  const [verifiedFilter, setVerifiedFilter] = useState<string>('all');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const { toast } = useToast();

  const filteredProviders = providers.filter((provider) => {
    if (verifiedFilter !== 'all') {
      const isVerified = verifiedFilter === 'verified';
      if (provider.verified !== isVerified) return false;
    }
    if (activeFilter !== 'all') {
      const isActive = activeFilter === 'active';
      if (provider.active !== isActive) return false;
    }
    return true;
  });

  const pendingProviders = providers.filter((p) => !p.verified);

  const handleAction = (provider: Provider, action: 'approve' | 'reject' | 'activate' | 'deactivate') => {
    const titles = {
      approve: 'Approve Provider',
      reject: 'Reject Provider',
      activate: 'Activate Provider',
      deactivate: 'Deactivate Provider',
    };
    const descriptions = {
      approve: `Are you sure you want to approve ${provider.name}'s verification request?`,
      reject: `Are you sure you want to reject ${provider.name}'s verification request?`,
      activate: `Are you sure you want to activate ${provider.name}?`,
      deactivate: `Are you sure you want to deactivate ${provider.name}?`,
    };
    setConfirmDialog({
      open: true,
      title: titles[action],
      description: descriptions[action],
      providerId: provider.id,
      action,
    });
  };

  const handleConfirmAction = () => {
    const { action, providerId } = confirmDialog;
    setProviders((prev) =>
      prev.map((provider) => {
        if (provider.id !== providerId) return provider;
        switch (action) {
          case 'approve':
            return { ...provider, verified: true };
          case 'reject':
            return { ...provider, verified: false };
          case 'activate':
            return { ...provider, active: true };
          case 'deactivate':
            return { ...provider, active: false };
          default:
            return provider;
        }
      })
    );
    toast({
      title: 'Action completed',
      description: `Provider has been ${action}d successfully.`,
    });
    setConfirmDialog({ ...confirmDialog, open: false });
  };

  const getProviderServices = (providerId: string) =>
    mockProviderServices.filter((ps) => ps.providerId === providerId);
  
  const getProviderBookings = (providerId: string) =>
    mockBookings.filter((b) => b.providerId === providerId);
  
  const getProviderReviews = (providerId: string) =>
    mockReviews.filter((r) => r.providerId === providerId);

  const columns = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'cnic', header: 'CNIC' },
    { key: 'phone1', header: 'Phone' },
    { key: 'city', header: 'City', sortable: true },
    {
      key: 'verified',
      header: 'Verified',
      render: (provider: Provider) => (
        <StatusBadge
          status={provider.verified ? 'success' : 'warning'}
          label={provider.verified ? 'Verified' : 'Pending'}
        />
      ),
    },
    {
      key: 'active',
      header: 'Status',
      render: (provider: Provider) => (
        <StatusBadge
          status={provider.active ? 'success' : 'muted'}
          label={provider.active ? 'Active' : 'Inactive'}
        />
      ),
    },
    {
      key: 'rating',
      header: 'Rating',
      render: (provider: Provider) => (
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 text-warning fill-warning" />
          <span>{provider.rating > 0 ? provider.rating.toFixed(1) : 'N/A'}</span>
        </div>
      ),
    },
    { key: 'createdAt', header: 'Created', sortable: true },
    {
      key: 'actions',
      header: 'Actions',
      render: (provider: Provider) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => {
              setSelectedProvider(provider);
              setViewDialogOpen(true);
            }}
          >
            <Eye className="h-4 w-4" />
          </Button>
          {!provider.verified && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleAction(provider, 'approve')}
              >
                <CheckCircle className="h-4 w-4 text-success" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleAction(provider, 'reject')}
              >
                <XCircle className="h-4 w-4 text-destructive" />
              </Button>
            </>
          )}
          {provider.verified && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleAction(provider, provider.active ? 'deactivate' : 'activate')}
            >
              {provider.active ? (
                <PowerOff className="h-4 w-4 text-destructive" />
              ) : (
                <Power className="h-4 w-4 text-success" />
              )}
            </Button>
          )}
        </div>
      ),
    },
  ];

  const filters = (
    <>
      <Select value={verifiedFilter} onValueChange={setVerifiedFilter}>
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Verified" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All</SelectItem>
          <SelectItem value="verified">Verified</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
        </SelectContent>
      </Select>
      <Select value={activeFilter} onValueChange={setActiveFilter}>
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All</SelectItem>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="inactive">Inactive</SelectItem>
        </SelectContent>
      </Select>
    </>
  );

  return (
    <div className="page-container">
      <PageHeader
        title="Providers"
        description={`Manage service providers • ${pendingProviders.length} pending verification`}
      />

      <DataTable
        data={filteredProviders}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Search providers..."
        filters={filters}
        emptyMessage="No providers found"
      />

      {/* View Provider Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Provider Details</DialogTitle>
          </DialogHeader>
          {selectedProvider && (
            <Tabs defaultValue="info" className="mt-4">
              <TabsList>
                <TabsTrigger value="info">Info</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="bookings">Bookings</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>
              
              <TabsContent value="info" className="space-y-4 mt-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary text-xl font-semibold">
                      {selectedProvider.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{selectedProvider.name}</h3>
                    <div className="flex gap-2 mt-1">
                      <StatusBadge
                        status={selectedProvider.verified ? 'success' : 'warning'}
                        label={selectedProvider.verified ? 'Verified' : 'Pending'}
                      />
                      <StatusBadge
                        status={selectedProvider.active ? 'success' : 'muted'}
                        label={selectedProvider.active ? 'Active' : 'Inactive'}
                      />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="font-medium">{selectedProvider.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Phone</p>
                    <p className="font-medium">{selectedProvider.phone1}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">CNIC</p>
                    <p className="font-medium">{selectedProvider.cnic}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">City</p>
                    <p className="font-medium">{selectedProvider.city}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground">Address</p>
                    <p className="font-medium">{selectedProvider.address}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Rating</p>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-warning fill-warning" />
                      <span className="font-medium">
                        {selectedProvider.rating > 0 ? selectedProvider.rating.toFixed(1) : 'N/A'}
                      </span>
                      <span className="text-muted-foreground">
                        ({selectedProvider.reviewCount} reviews)
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Member Since</p>
                    <p className="font-medium">{selectedProvider.createdAt}</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="services" className="mt-4">
                <div className="space-y-3">
                  {getProviderServices(selectedProvider.id).length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">No services listed</p>
                  ) : (
                    getProviderServices(selectedProvider.id).map((service) => (
                      <div key={service.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium">{service.serviceName}</h4>
                            <p className="text-sm text-muted-foreground">{service.description}</p>
                          </div>
                          <span className="font-semibold">PKR {service.price}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </TabsContent>

              <TabsContent value="bookings" className="mt-4">
                <div className="space-y-3">
                  {getProviderBookings(selectedProvider.id).length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">No bookings yet</p>
                  ) : (
                    getProviderBookings(selectedProvider.id).map((booking) => (
                      <div key={booking.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium">{booking.serviceName}</h4>
                            <p className="text-sm text-muted-foreground">
                              {booking.date} at {booking.time}
                            </p>
                          </div>
                          <StatusBadge
                            status={booking.status === 'completed' ? 'success' : booking.status === 'cancelled' ? 'danger' : 'info'}
                            label={booking.status.replace('_', ' ')}
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-4">
                <div className="space-y-3">
                  {getProviderReviews(selectedProvider.id).length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">No reviews yet</p>
                  ) : (
                    getProviderReviews(selectedProvider.id).map((review) => (
                      <div key={review.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium">{review.userName}</span>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${i < review.rating ? 'text-warning fill-warning' : 'text-muted'}`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{review.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </TabsContent>
            </Tabs>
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
        confirmLabel={confirmDialog.action.charAt(0).toUpperCase() + confirmDialog.action.slice(1)}
        variant={confirmDialog.action === 'reject' || confirmDialog.action === 'deactivate' ? 'destructive' : 'default'}
      />
    </div>
  );
}
