import React, { useState } from 'react';
import { Plus, Edit, Power, PowerOff, ChevronRight, Folder, FileText, Image as ImageIcon } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { ImageUpload } from '@/components/common/ImageUpload';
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
import { mockServices } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import type { Service } from '@/types';
import { cn } from '@/lib/utils';

export default function ServicesPage() {
  const [services, setServices] = useState(mockServices);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '', parentId: '', image: '' });
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    serviceId: string;
    action: 'activate' | 'deactivate';
  }>({ open: false, serviceId: '', action: 'activate' });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const { toast } = useToast();

  // Build tree structure
  const buildServiceTree = (parentId: string | null = null): Service[] => {
    return services
      .filter((s) => s.parentId === parentId)
      .filter((s) => {
        if (searchQuery) {
          return s.name.toLowerCase().includes(searchQuery.toLowerCase());
        }
        return true;
      })
      .filter((s) => {
        if (activeFilter !== 'all') {
          return activeFilter === 'active' ? s.active : !s.active;
        }
        return true;
      })
      .map((service) => ({
        ...service,
        children: buildServiceTree(service.id),
      }));
  };

  const parentServices = services.filter((s) => s.parentId === null);
  const serviceTree = buildServiceTree();

  const handleAddService = () => {
    setSelectedService(null);
    setFormData({ name: '', description: '', parentId: '', image: '' });
    setEditDialogOpen(true);
  };

  const handleEditService = (service: Service) => {
    setSelectedService(service);
    setFormData({
      name: service.name,
      description: service.description,
      parentId: service.parentId || '',
      image: service.image || '',
    });
    setEditDialogOpen(true);
  };

  const handleSaveService = () => {
    if (!formData.name.trim()) {
      toast({ title: 'Error', description: 'Service name is required', variant: 'destructive' });
      return;
    }

    if (selectedService) {
      // Update
      setServices((prev) =>
        prev.map((s) =>
          s.id === selectedService.id
            ? { 
                ...s, 
                name: formData.name, 
                description: formData.description, 
                parentId: formData.parentId || null,
                image: formData.image || undefined,
              }
            : s
        )
      );
      toast({ title: 'Service updated', description: 'The service has been updated successfully.' });
    } else {
      // Create
      const newService: Service = {
        id: String(Date.now()),
        name: formData.name,
        description: formData.description,
        parentId: formData.parentId || null,
        image: formData.image || undefined,
        active: true,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setServices((prev) => [...prev, newService]);
      toast({ title: 'Service created', description: 'The service has been created successfully.' });
    }
    setEditDialogOpen(false);
  };

  const handleToggleActive = (service: Service) => {
    setConfirmDialog({
      open: true,
      serviceId: service.id,
      action: service.active ? 'deactivate' : 'activate',
    });
  };

  const handleConfirmToggle = () => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === confirmDialog.serviceId ? { ...s, active: !s.active } : s
      )
    );
    toast({
      title: `Service ${confirmDialog.action}d`,
      description: `The service has been ${confirmDialog.action}d successfully.`,
    });
    setConfirmDialog({ ...confirmDialog, open: false });
  };

  const ServiceItem = ({ service, level = 0 }: { service: Service & { children?: Service[] }; level?: number }) => {
    const [expanded, setExpanded] = useState(true);
    const hasChildren = service.children && service.children.length > 0;

    return (
      <div>
        <div
          className={cn(
            'flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors',
            level > 0 && 'ml-6 border-l border-border pl-6'
          )}
        >
          <button
            onClick={() => setExpanded(!expanded)}
            className={cn('w-5 h-5 flex items-center justify-center', !hasChildren && 'invisible')}
          >
            <ChevronRight
              className={cn('h-4 w-4 text-muted-foreground transition-transform', expanded && 'rotate-90')}
            />
          </button>
          
          {/* Service Image or Icon */}
          {service.image ? (
            <div className="w-10 h-10 rounded-lg overflow-hidden border border-border flex-shrink-0">
              <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
            </div>
          ) : hasChildren ? (
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Folder className="h-5 w-5 text-primary" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
              <FileText className="h-5 w-5 text-muted-foreground" />
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <span className="font-medium">{service.name}</span>
            <p className="text-sm text-muted-foreground line-clamp-1">{service.description}</p>
          </div>
          <StatusBadge
            status={service.active ? 'success' : 'muted'}
            label={service.active ? 'Active' : 'Inactive'}
          />
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleEditService(service)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleToggleActive(service)}
            >
              {service.active ? (
                <PowerOff className="h-4 w-4 text-destructive" />
              ) : (
                <Power className="h-4 w-4 text-success" />
              )}
            </Button>
          </div>
        </div>
        {expanded && hasChildren && (
          <div>
            {service.children!.map((child) => (
              <ServiceItem key={child.id} service={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Services"
        description="Manage service categories and subcategories"
        actions={
          <Button onClick={handleAddService}>
            <Plus className="h-4 w-4 mr-2" />
            Add Service
          </Button>
        }
      />

      {/* Filters */}
      <div className="flex gap-4">
        <Input
          placeholder="Search services..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-xs"
        />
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
      </div>

      {/* Service Tree */}
      <div className="bg-card border border-border rounded-xl p-4">
        {serviceTree.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">No services found</p>
        ) : (
          <div className="space-y-1">
            {serviceTree.map((service) => (
              <ServiceItem key={service.id} service={service} />
            ))}
          </div>
        )}
      </div>

      {/* Edit/Add Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{selectedService ? 'Edit Service' : 'Add Service'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter service name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Enter service description"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="parent">Parent Category</Label>
              <Select
                value={formData.parentId || "none"}
                onValueChange={(value) => setFormData({ ...formData, parentId: value === "none" ? "" : value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="None (Top Level)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None (Top Level)</SelectItem>
                  {parentServices
                    .filter((s) => s.id !== selectedService?.id)
                    .map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Service Image</Label>
              <ImageUpload
                value={formData.image}
                onChange={(url) => setFormData({ ...formData, image: url })}
                aspectRatio="wide"
                placeholder="Upload service image"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveService}>
              {selectedService ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirm Dialog */}
      <ConfirmDialog
        open={confirmDialog.open}
        onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}
        title={confirmDialog.action === 'activate' ? 'Activate Service' : 'Deactivate Service'}
        description={`Are you sure you want to ${confirmDialog.action} this service?`}
        onConfirm={handleConfirmToggle}
        confirmLabel={confirmDialog.action === 'activate' ? 'Activate' : 'Deactivate'}
        variant={confirmDialog.action === 'deactivate' ? 'destructive' : 'default'}
      />
    </div>
  );
}
