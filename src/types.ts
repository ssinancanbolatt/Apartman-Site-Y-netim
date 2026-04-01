import React from 'react';

export type Screen = 
  | 'dashboard' 
  | 'apartments' 
  | 'payments' 
  | 'ai-assistant' 
  | 'invoices' 
  | 'expenses' 
  | 'complaints' 
  | 'settings' 
  | 'super-admin' 
  | 'contact'
  | 'super-admin-sites'
  | 'super-admin-apartments'
  | 'super-admin-payments'
  | 'super-admin-settings'
  | 'super-admin-managers';

export interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  icon: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'error' | 'neutral';
  badge?: string;
}

export interface ActivityItem {
  id: string;
  type: 'ai' | 'payment' | 'complaint' | 'optimization';
  title: string;
  description: string;
  time: string;
  amount?: string;
}

export interface Apartment {
  id: string;
  unit: string;
  type: string;
  location: string;
  status: 'Occupied' | 'Vacant' | 'For Rent';
  resident?: string;
  leaseEnd?: string;
  price?: string;
  applicants?: number;
  aiInsight?: string;
  probability?: string;
  residents?: string[];
}
