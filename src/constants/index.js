import {
  LayoutDashboard,
  ArrowLeftRight,
  BarChart3,
  Bot,
  Settings,
  Users,
} from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Transactions', path: '/transactions', icon: ArrowLeftRight },
  { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { label: 'AI Assistant', path: '/assistant', icon: Bot },
  { label: 'Settings', path: '/settings', icon: Settings },
];

export const ADMIN_NAV_ITEMS = [
  { label: 'User Management', path: '/admin/users', icon: Users },
];

export const CATEGORIES = [
  'Salary',
  'Freelance',
  'Investment',
  'Food',
  'Rent',
  'Entertainment',
  'Shopping',
  'Transport',
  'Health',
  'Education',
  'Utilities',
  'Travel',
  'Other',
];

export const TRANSACTION_TYPES = [
  { value: 'INCOME', label: 'Income' },
  { value: 'EXPENSE', label: 'Expense' },
];

export const ROLES = [
  { value: 'VIEWER', label: 'Viewer' },
  { value: 'ANALYST', label: 'Analyst' },
  { value: 'ADMIN', label: 'Admin' },
];

export const CHART_COLORS = [
  '#76251b', '#d5662c', '#dfa76e', '#5c7062', '#8b614d', '#bf8063',
  '#533a35', '#dd8e38', '#739384', '#977782', '#a7a367', '#a95d46', '#693e4b',
];

export const CATEGORY_ICONS = {
  Salary: '💰',
  Freelance: '💻',
  Investment: '📈',
  Food: '🍕',
  Rent: '🏠',
  Entertainment: '🎬',
  Shopping: '🛍️',
  Transport: '🚗',
  Health: '🏥',
  Education: '📚',
  Utilities: '⚡',
  Travel: '✈️',
  Other: '📦',
};

export const PAGE_SIZE = 10;
