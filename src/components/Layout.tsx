import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  LayoutDashboard,
  Package,
  Plus,
  LogOut,
  User,
  Wifi,
  WifiOff,
  Users,
  TrendingUp,
} from 'lucide-react';
import { useSocket } from '../contexts/SocketContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const { connected } = useSocket();
  const location = useLocation();

  // Role-based navigation
  const getNavigation = () => {
    const baseNavigation = [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ];

    switch (user?.role) {
      case 'admin':
        return [
          ...baseNavigation,
          { name: 'All Deliveries', href: '/deliveries', icon: Package },
          { name: 'User Management', href: '/users', icon: Users },
          { name: 'Reports', href: '/reports', icon: TrendingUp },
          { name: 'Settings', href: '/settings', icon: Plus },
        ];
      case 'manager':
        return [
          ...baseNavigation,
          { name: 'Deliveries', href: '/deliveries', icon: Package },
          {
            name: 'Assign Drivers',
            href: '/deliveries',
            icon: Users,
          },
          { name: 'Driver Management', href: '/drivers', icon: TrendingUp },
        ];
      case 'agent':
      default:
        return [
          ...baseNavigation,
          { name: 'My Deliveries', href: '/deliveries', icon: Package },
          { name: 'Request Delivery', href: '/deliveries/create', icon: Plus },
        ];
    }
  };

  const navigation = getNavigation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg">
        <div className="flex h-16 items-center justify-between px-6 border-b">
          <h1 className="text-xl font-bold text-gray-900">SwiftMove</h1>
          <div className="flex items-center space-x-2">
            {connected ? (
              <Wifi className="h-4 w-4 text-green-500" />
            ) : (
              <WifiOff className="h-4 w-4 text-red-500" />
            )}
          </div>
        </div>

        <nav className="mt-6 px-3">
          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`${
                    isActive(item.href)
                      ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-500'
                      : 'text-gray-700 hover:bg-gray-50'
                  } group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors`}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User info and logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          <div className="flex items-center space-x-3 mb-3">
            <div className="flex-shrink-0">
              <User className="h-8 w-8 text-gray-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
          >
            <LogOut className="mr-3 h-4 w-4" />
            Sign out
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="pl-64">
        <main className="py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
