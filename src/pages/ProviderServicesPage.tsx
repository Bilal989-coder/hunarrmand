import React, { useState } from 'react';
import { Edit, Power, PowerOff, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/common/DataTable';
import { StatusBadge } from '@/components/common/StatusBadge';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
import { mockProviderServices, mockProviders, mockServices } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import type { ProviderService } from '@/types';

export default function ProviderServicesPage() {
  const [providerServices, setProviderServices] = useState(mockProviderServices);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ProviderService | null>(null);
  const [formData, setFormData] = useState({ price: '', description: '' });
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    serviceId: string;
    action: 'disable' | 'enable' | 'remove';
    title: string;
    description: string;
  }>({ open: false, serviceId: '', action: 'disable', title: '', description: '' });
  const [providerFilter, setProviderFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const { toast } = useToast();

  const providers = mockProviders;
  const services = mockServices.filter((s) => s.parentId !== null); // Only sub-services

  const filteredServices = providerServices.filter((ps) => {
    if (providerFilter !== 'all' && ps.providerId !== providerFilter) return false;
    if (serviceFilter !== 'all' && ps.serviceId !== serviceFilter) return false;
    return true;
  });

  const handleEdit = (ps: ProviderService) => {
    setSelectedService(ps);
    setFormData({ price: String(ps.price), description: ps.description });
    setEditDialogOpen(true);
  };

  const handleSave = () => {
    if (!selectedService) return;
    const price = parseFloat(formData.price);
    if (isNaN(price) || price <= 0) {
      toast({ title: 'Error', description: 'Please enter a valid price', variant: 'destructive' });
      return;
    }
    setProviderServices((prev) =>
      prev.map((ps) =>
        ps.id === selectedService.id
          ? { ...ps, price, description: formData.description }
          : ps
      )
    );
    toast({ title: 'Updated', description: 'Provider service has been updated.' });
    setEditDialogOpen(false);
  };

  const handleToggle = (ps: ProviderService) => {
    setConfirmDialog({
      open: true,
      serviceId: ps.id,
      action: ps.active ? 'disable' : 'enable',
      title: ps.active ? 'Disable Listing' : 'Enable Listing',
      description: `Are you sure you want to ${ps.active ? 'disable' : 'enable'} this listing?`,
    });
  };

  const handleRemove = (ps: ProviderService) => {
    setConfirmDialog({
      open: true,
      serviceId: ps.id,
      action: 'remove',
      title: 'Remove Listing',
      description: 'Are you sure you want to remove this listing? This action cannot be undone.',
    });
  };

  const handleConfirmAction = () => {
    if (confirmDialog.action === 'remove') {
      setProviderServices((prev) => prev.filter((ps) => ps.id !== confirmDialog.serviceId));
      toast({ title: 'Removed', description: 'The listing has been removed.' });
    } else {
      setProviderServices((prev) =>
        prev.map((ps) =>
          ps.id === confirmDialog.serviceId ? { ...ps, active: !ps.active } : ps
        )
      );
      toast({
        title: confirmDialog.action === 'enable' ? 'Enabled' : 'Disabled',
        description: `The listing has been ${confirmDialog.action}d.`,
      });
    }
    setConfirmDialog({ ...confirmDialog, open: false });
  };

  const columns = [
    { key: 'providerName', header: 'Provider', sortable: true },
    { key: 'serviceName', header: 'Service', sortable: true },
    {
      key: 'price',
      header: 'Price',
      sortable: true,
      render: (ps: ProviderService) => <span>PKR {ps.price.toLocaleString()}</span>,
    },
    {
      key: 'description',
      header: 'Description',
      render: (ps: ProviderService) => (
        <span className="text-muted-foreground line-clamp-1 max-w-xs">{ps.description}</span>
      ),
    },
    {
      key: 'active',
      header: 'Status',
      render: (ps: ProviderService) => (
        <StatusBadge
          status={ps.active ? 'success' : 'muted'}
          label={ps.active ? 'Active' : 'Disabled'}
        />
      ),
    },
    { key: 'createdAt', header: 'Created', sortable: true },
    {
      key: 'actions',
      header: 'Actions',
      render: (ps: ProviderService) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(ps)}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleToggle(ps)}>
            {ps.active ? (
              <PowerOff className="h-4 w-4 text-destructive" />
            ) : (
              <Power className="h-4 w-4 text-success" />
            )}
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleRemove(ps)}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  const filters = (
    <>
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
      <Select value={serviceFilter} onValueChange={setServiceFilter}>
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Service" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Services</SelectItem>
          {services.map((s) => (
            <SelectItem key={s.id} value={s.id}>
              {s.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Provider Services"
        description="Manage provider service listings and pricing"
      />

      <DataTable
        data={filteredServices}
        columns={columns}
        searchKey="providerName"
        searchPlaceholder="Search by provider..."
        filters={filters}
        emptyMessage="No provider services found"
      />

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Listing</DialogTitle>
          </DialogHeader>
          {selectedService && (
            <div className="space-y-4 py-4">
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">Provider</p>
                <p className="font-medium">{selectedService.providerName}</p>
                <p className="text-sm text-muted-foreground mt-2">Service</p>
                <p className="font-medium">{selectedService.serviceName}</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (PKR)</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirm Dialog */}
      <ConfirmDialog
        open={confirmDialog.open}
        onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}
        title={confirmDialog.title}
        description={confirmDialog.description}
        onConfirm={handleConfirmAction}
        confirmLabel={confirmDialog.action === 'remove' ? 'Remove' : confirmDialog.action === 'enable' ? 'Enable' : 'Disable'}
        variant={confirmDialog.action === 'remove' || confirmDialog.action === 'disable' ? 'destructive' : 'default'}
      />
    </div>
  );
}
