import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Ban, CheckCircle, UserX } from 'lucide-react';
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
import { mockUsers } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import type { User } from '@/types';

export default function UsersPage() {
  const [users, setUsers] = useState(mockUsers);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    title: string;
    description: string;
    userId: string;
    action: 'block' | 'unblock';
  }>({ open: false, title: '', description: '', userId: '', action: 'block' });
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [cityFilter, setCityFilter] = useState<string>('all');
  const { toast } = useToast();

  const filteredUsers = users.filter((user) => {
    if (statusFilter !== 'all' && user.status !== statusFilter) return false;
    if (cityFilter !== 'all' && user.city !== cityFilter) return false;
    return true;
  });

  const cities = [...new Set(users.map((u) => u.city))];

  const handleBlockUser = (user: User) => {
    if (user.status === 'blocked') {
      setConfirmDialog({
        open: true,
        title: 'Unblock User',
        description: `Are you sure you want to unblock ${user.name}? They will be able to access the platform again.`,
        userId: user.id,
        action: 'unblock',
      });
    } else {
      setConfirmDialog({
        open: true,
        title: 'Block User',
        description: `Are you sure you want to block ${user.name}? They will not be able to access the platform.`,
        userId: user.id,
        action: 'block',
      });
    }
  };

  const handleConfirmAction = () => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === confirmDialog.userId
          ? { ...user, status: confirmDialog.action === 'block' ? 'blocked' : 'active' }
          : user
      )
    );
    toast({
      title: confirmDialog.action === 'block' ? 'User blocked' : 'User unblocked',
      description: `The user has been ${confirmDialog.action === 'block' ? 'blocked' : 'unblocked'} successfully.`,
    });
    setConfirmDialog({ ...confirmDialog, open: false });
  };

  const columns = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'email', header: 'Email', sortable: true },
    { key: 'phone', header: 'Phone' },
    { key: 'city', header: 'City', sortable: true },
    {
      key: 'status',
      header: 'Status',
      render: (user: User) => (
        <StatusBadge
          status={user.status === 'active' ? 'success' : 'danger'}
          label={user.status === 'active' ? 'Active' : 'Blocked'}
        />
      ),
    },
    { key: 'createdAt', header: 'Created Date', sortable: true },
    {
      key: 'actions',
      header: 'Actions',
      render: (user: User) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => {
              setSelectedUser(user);
              setViewDialogOpen(true);
            }}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => handleBlockUser(user)}
          >
            {user.status === 'blocked' ? (
              <CheckCircle className="h-4 w-4 text-success" />
            ) : (
              <Ban className="h-4 w-4 text-destructive" />
            )}
          </Button>
        </div>
      ),
    },
  ];

  const filters = (
    <>
      <Select value={statusFilter} onValueChange={setStatusFilter}>
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="blocked">Blocked</SelectItem>
        </SelectContent>
      </Select>
      <Select value={cityFilter} onValueChange={setCityFilter}>
        <SelectTrigger className="w-32">
          <SelectValue placeholder="City" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Cities</SelectItem>
          {cities.map((city) => (
            <SelectItem key={city} value={city}>
              {city}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );

  return (
    <div className="page-container">
      <PageHeader
        title="Users"
        description="Manage platform users and their access"
      />

      <DataTable
        data={filteredUsers}
        columns={columns}
        searchKey="name"
        searchPlaceholder="Search users..."
        filters={filters}
        emptyMessage="No users found"
      />

      {/* View User Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xl font-semibold">
                    {selectedUser.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedUser.name}</h3>
                  <StatusBadge
                    status={selectedUser.status === 'active' ? 'success' : 'danger'}
                    label={selectedUser.status === 'active' ? 'Active' : 'Blocked'}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <p className="font-medium">{selectedUser.email}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Phone</p>
                  <p className="font-medium">{selectedUser.phone}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">City</p>
                  <p className="font-medium">{selectedUser.city}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Member Since</p>
                  <p className="font-medium">{selectedUser.createdAt}</p>
                </div>
              </div>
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
        confirmLabel={confirmDialog.action === 'block' ? 'Block' : 'Unblock'}
        variant={confirmDialog.action === 'block' ? 'destructive' : 'default'}
      />
    </div>
  );
}
