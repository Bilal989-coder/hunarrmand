import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';
import { useAuth } from '@/contexts/AuthContext';
import hunarrmandIcon from '@/assets/hunarrmand-icon-removebg-preview.png';

export function AdminLayout() {
  const { isAuthenticated, isLoading } = useAuth();

  // Check localStorage for token as auth guard
  const hasToken = localStorage.getItem('token');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-pulse-subtle">
            <img 
              src={hunarrmandIcon} 
              alt="Hunarrmand" 
              className="w-14 h-14 rounded-xl shadow-lg"
            />
          </div>
          <p className="text-sm text-muted-foreground animate-pulse">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated or no token
  if (!isAuthenticated || !hasToken) {
    return <Navigate to="/login" replace />;
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AdminSidebar />
        <SidebarInset className="flex-1 flex flex-col">
          <AdminHeader />
          <main className="flex-1 p-4 sm:p-6 animate-fade-in overflow-x-hidden">
            <Outlet />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
