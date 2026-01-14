import React, { useState, useRef } from 'react';
import { User, Shield, Settings as SettingsIcon, Save, Upload, DollarSign, Plus, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { mockCommissionTiers } from '@/lib/mock-data';
import type { CommissionTier } from '@/types';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+92 300 0000000',
    avatar: '',
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({});

  const [systemSettings, setSystemSettings] = useState({
    commissionRate: 10,
    higherRateThreshold: 3000,
    higherCommissionRate: 15,
    minBookingAmount: 500,
    enableNotifications: true,
    enableEmailAlerts: true,
    requireVerification: true,
    autoApproveProviders: false,
    maxActiveBookingsPerUser: 5,
  });

  const [commissionTiers, setCommissionTiers] = useState<CommissionTier[]>(mockCommissionTiers);
  const [newTier, setNewTier] = useState({ name: '', minAmount: 0, maxAmount: 0, rate: 10 });

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({ title: 'Error', description: 'Please upload an image file', variant: 'destructive' });
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast({ title: 'Error', description: 'Image size should be less than 2MB', variant: 'destructive' });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileForm({ ...profileForm, avatar: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = () => {
    toast({ title: 'Profile updated', description: 'Your profile has been updated successfully.' });
  };

  const validatePassword = (): boolean => {
    const errors: Record<string, string> = {};

    if (!passwordForm.currentPassword) {
      errors.currentPassword = 'Current password is required';
    }

    if (!passwordForm.newPassword) {
      errors.newPassword = 'New password is required';
    } else if (passwordForm.newPassword.length < 8) {
      errors.newPassword = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(passwordForm.newPassword)) {
      errors.newPassword = 'Password must contain uppercase, lowercase, and number';
    }

    if (!passwordForm.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleUpdatePassword = () => {
    if (!validatePassword()) return;

    // Simulate password check
    if (passwordForm.currentPassword !== 'admin123') {
      setPasswordErrors({ currentPassword: 'Current password is incorrect' });
      return;
    }

    toast({ title: 'Password updated', description: 'Your password has been changed successfully.' });
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setPasswordErrors({});
  };

  const handleSaveSystem = () => {
    toast({ title: 'Settings saved', description: 'System settings have been updated.' });
  };

  const handleAddTier = () => {
    if (!newTier.name.trim()) {
      toast({ title: 'Error', description: 'Tier name is required', variant: 'destructive' });
      return;
    }

    const tier: CommissionTier = {
      id: String(Date.now()),
      name: newTier.name,
      minAmount: newTier.minAmount,
      maxAmount: newTier.maxAmount || null,
      rate: newTier.rate,
      active: true,
    };

    setCommissionTiers([...commissionTiers, tier]);
    setNewTier({ name: '', minAmount: 0, maxAmount: 0, rate: 10 });
    toast({ title: 'Tier added', description: 'Commission tier has been added.' });
  };

  const handleDeleteTier = (id: string) => {
    setCommissionTiers(commissionTiers.filter(t => t.id !== id));
    toast({ title: 'Tier deleted', description: 'Commission tier has been removed.' });
  };

  const handleToggleTier = (id: string) => {
    setCommissionTiers(commissionTiers.map(t => 
      t.id === id ? { ...t, active: !t.active } : t
    ));
  };

  const formatCurrency = (value: number) => `PKR ${value.toLocaleString()}`;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your account and system settings"
      />

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="flex-wrap">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="system" className="flex items-center gap-2">
            <SettingsIcon className="h-4 w-4" />
            System
          </TabsTrigger>
          <TabsTrigger value="commission" className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Commission
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <div className="bg-card border border-border rounded-xl p-6 max-w-2xl">
            <h3 className="text-lg font-semibold mb-6">Profile Settings</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
                <div className="relative w-20 h-20 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center">
                  {profileForm.avatar ? (
                    <img src={profileForm.avatar} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-primary text-2xl font-semibold">
                      {profileForm.name.charAt(0)}
                    </span>
                  )}
                </div>
                <div>
                  <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="h-4 w-4 mr-2" />
                    Change Photo
                  </Button>
                  <p className="text-sm text-muted-foreground mt-1">JPG, PNG up to 2MB</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  />
                </div>
              </div>

              <Button onClick={handleSaveProfile}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system">
          <div className="bg-card border border-border rounded-xl p-6 max-w-2xl">
            <h3 className="text-lg font-semibold mb-6">System Settings</h3>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minBooking">Min Booking Amount (PKR)</Label>
                  <Input
                    id="minBooking"
                    type="number"
                    value={systemSettings.minBookingAmount}
                    onChange={(e) => setSystemSettings({ ...systemSettings, minBookingAmount: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxBookings">Max Active Bookings per User</Label>
                  <Input
                    id="maxBookings"
                    type="number"
                    value={systemSettings.maxActiveBookingsPerUser}
                    onChange={(e) => setSystemSettings({ ...systemSettings, maxActiveBookingsPerUser: parseInt(e.target.value) || 1 })}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive notifications for new bookings and updates</p>
                  </div>
                  <Switch
                    checked={systemSettings.enableNotifications}
                    onCheckedChange={(checked) => setSystemSettings({ ...systemSettings, enableNotifications: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Alerts</p>
                    <p className="text-sm text-muted-foreground">Receive email alerts for important events</p>
                  </div>
                  <Switch
                    checked={systemSettings.enableEmailAlerts}
                    onCheckedChange={(checked) => setSystemSettings({ ...systemSettings, enableEmailAlerts: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Require Provider Verification</p>
                    <p className="text-sm text-muted-foreground">New providers must be verified before accepting bookings</p>
                  </div>
                  <Switch
                    checked={systemSettings.requireVerification}
                    onCheckedChange={(checked) => setSystemSettings({ ...systemSettings, requireVerification: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Auto-approve Providers</p>
                    <p className="text-sm text-muted-foreground">Automatically approve provider registrations</p>
                  </div>
                  <Switch
                    checked={systemSettings.autoApproveProviders}
                    onCheckedChange={(checked) => setSystemSettings({ ...systemSettings, autoApproveProviders: checked })}
                  />
                </div>
              </div>

              <Button onClick={handleSaveSystem}>
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Commission Tab */}
        <TabsContent value="commission">
          <div className="space-y-6 max-w-3xl">
            {/* Commission Tiers */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">Commission Rate Tiers</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Set different commission rates based on booking amount. Higher value bookings can have different rates.
              </p>

              <div className="space-y-3">
                {commissionTiers.map((tier) => (
                  <div
                    key={tier.id}
                    className={cn(
                      'flex items-center justify-between p-4 rounded-lg border',
                      tier.active ? 'bg-background border-border' : 'bg-muted/50 border-muted'
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <Switch
                        checked={tier.active}
                        onCheckedChange={() => handleToggleTier(tier.id)}
                      />
                      <div>
                        <p className={cn('font-medium', !tier.active && 'text-muted-foreground')}>
                          {tier.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatCurrency(tier.minAmount)} - {tier.maxAmount ? formatCurrency(tier.maxAmount) : 'Unlimited'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={cn(
                        'text-lg font-semibold',
                        tier.active ? 'text-primary' : 'text-muted-foreground'
                      )}>
                        {tier.rate}%
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                        onClick={() => handleDeleteTier(tier.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-6" />

              {/* Add New Tier */}
              <div className="space-y-4">
                <h4 className="font-medium">Add New Tier</h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tierName">Name</Label>
                    <Input
                      id="tierName"
                      value={newTier.name}
                      onChange={(e) => setNewTier({ ...newTier, name: e.target.value })}
                      placeholder="e.g., Premium"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minAmount">Min Amount (PKR)</Label>
                    <Input
                      id="minAmount"
                      type="number"
                      value={newTier.minAmount}
                      onChange={(e) => setNewTier({ ...newTier, minAmount: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxAmount">Max Amount (PKR)</Label>
                    <Input
                      id="maxAmount"
                      type="number"
                      value={newTier.maxAmount}
                      onChange={(e) => setNewTier({ ...newTier, maxAmount: parseInt(e.target.value) || 0 })}
                      placeholder="0 for unlimited"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rate">Rate (%)</Label>
                    <Input
                      id="rate"
                      type="number"
                      min="0"
                      max="100"
                      value={newTier.rate}
                      onChange={(e) => setNewTier({ ...newTier, rate: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                </div>
                <Button onClick={handleAddTier}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Tier
                </Button>
              </div>
            </div>

            {/* Quick Settings */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Commission Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="defaultRate">Default Commission Rate (%)</Label>
                  <Input
                    id="defaultRate"
                    type="number"
                    min="0"
                    max="100"
                    value={systemSettings.commissionRate}
                    onChange={(e) => setSystemSettings({ ...systemSettings, commissionRate: parseInt(e.target.value) || 0 })}
                  />
                  <p className="text-xs text-muted-foreground">Used when no tier matches</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="threshold">Higher Rate Threshold (PKR)</Label>
                  <Input
                    id="threshold"
                    type="number"
                    value={systemSettings.higherRateThreshold}
                    onChange={(e) => setSystemSettings({ ...systemSettings, higherRateThreshold: parseInt(e.target.value) || 0 })}
                  />
                  <p className="text-xs text-muted-foreground">Bookings above this amount use higher rate</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="higherRate">Higher Commission Rate (%)</Label>
                  <Input
                    id="higherRate"
                    type="number"
                    min="0"
                    max="100"
                    value={systemSettings.higherCommissionRate}
                    onChange={(e) => setSystemSettings({ ...systemSettings, higherCommissionRate: parseInt(e.target.value) || 0 })}
                  />
                  <p className="text-xs text-muted-foreground">Rate for high-value bookings</p>
                </div>
              </div>
              <Button className="mt-4" onClick={handleSaveSystem}>
                <Save className="h-4 w-4 mr-2" />
                Save Commission Settings
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <div className="bg-card border border-border rounded-xl p-6 max-w-2xl">
            <h3 className="text-lg font-semibold mb-6">Security Settings</h3>
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                    className={passwordErrors.currentPassword ? 'border-destructive' : ''}
                  />
                  {passwordErrors.currentPassword && (
                    <p className="text-sm text-destructive">{passwordErrors.currentPassword}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    className={passwordErrors.newPassword ? 'border-destructive' : ''}
                  />
                  {passwordErrors.newPassword && (
                    <p className="text-sm text-destructive">{passwordErrors.newPassword}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Must be at least 8 characters with uppercase, lowercase, and number
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    className={passwordErrors.confirmPassword ? 'border-destructive' : ''}
                  />
                  {passwordErrors.confirmPassword && (
                    <p className="text-sm text-destructive">{passwordErrors.confirmPassword}</p>
                  )}
                </div>
              </div>

              <Button onClick={handleUpdatePassword}>
                Update Password
              </Button>

              <Separator />

              <div>
                <h4 className="font-medium mb-4">Recent Activity</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last login</span>
                    <span>Today at 10:30 AM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last password change</span>
                    <span>30 days ago</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Device</span>
                    <span>Chrome on Windows</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
