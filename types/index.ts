export interface User {
  id: string;
  email: string;
  full_name: string;
  phone_number: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
  is_verified: boolean;
}

export interface Admin {
  id: string;
  email: string;
  full_name: string;
  role: 'super_admin' | 'admin';
  created_at: string;
  is_active: boolean;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  price?: number;
  category: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  service_id: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  description: string;
  amount?: number;
  created_at: string;
  updated_at: string;
  user?: User;
  service?: Service;
}

export interface Testimonial {
  id: string;
  user_name: string;
  user_email: string;
  rating: number;
  message: string;
  is_approved: boolean;
  created_at: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  is_active: boolean;
  created_at: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'responded';
  created_at: string;
}

export interface AuthUser {
  id: string;
  email: string;
  email_confirmed_at?: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
  };
}

export interface ContentSettings {
  id: string;
  key: string;
  value: string;
  updated_at: string;
}

export interface Analytics {
  total_users: number;
  total_orders: number;
  total_revenue: number;
  pending_orders: number;
}
