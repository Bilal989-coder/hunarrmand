import React from 'react';
import { cn } from '@/lib/utils';

type StatusType = 'success' | 'warning' | 'danger' | 'info' | 'muted';

interface StatusBadgeProps {
  status: StatusType;
  label: string;
}

const statusClasses: Record<StatusType, string> = {
  success: 'status-badge-success',
  warning: 'status-badge-warning',
  danger: 'status-badge-danger',
  info: 'status-badge-info',
  muted: 'status-badge-muted',
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span className={cn('status-badge', statusClasses[status])}>
      {label}
    </span>
  );
}

// Helper function to get booking status type
export function getBookingStatusType(status: string): StatusType {
  switch (status) {
    case 'completed':
      return 'success';
    case 'in_progress':
    case 'accepted':
      return 'info';
    case 'pending':
      return 'warning';
    case 'cancelled':
    case 'rejected':
      return 'danger';
    default:
      return 'muted';
  }
}

// Helper function to format booking status label
export function formatBookingStatus(status: string): string {
  return status.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}
