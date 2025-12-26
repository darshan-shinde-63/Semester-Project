import { Link, useLocation } from 'react-router-dom';
import { 
  Home, Search, AlertCircle, Users, Activity, 
  Settings, Building2, Droplets, BarChart, 
  FileText, UserCog, Database
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const getMenuItems = () => {
    switch (user.role) {
      case 'individual':
        return [
          { icon: Home, label: 'Dashboard', path: '/dashboard/individual' },
          { icon: Search, label: 'Search Donors', path: '/dashboard/individual#search' },
          { icon: AlertCircle, label: 'Post Emergency', path: '/dashboard/individual#emergency' },
          { icon: FileText, label: 'My Requests', path: '/dashboard/individual#requests' },
          { icon: Settings, label: 'Profile', path: '/dashboard/individual#profile' },
        ];
      case 'hospital':
        return [
          { icon: Home, label: 'Dashboard', path: '/dashboard/hospital' },
          { icon: AlertCircle, label: 'Emergency Requests', path: '/dashboard/hospital#emergency' },
          { icon: Droplets, label: 'Blood Stock', path: '/dashboard/hospital#stock' },
          { icon: Users, label: 'Appointments', path: '/dashboard/hospital#appointments' },
          { icon: BarChart, label: 'Analytics', path: '/dashboard/hospital#analytics' },
          { icon: Settings, label: 'Settings', path: '/dashboard/hospital#settings' },
        ];
      case 'bloodbank':
        return [
          { icon: Home, label: 'Dashboard', path: '/dashboard/bloodbank' },
          { icon: Database, label: 'Inventory', path: '/dashboard/bloodbank#inventory' },
          { icon: AlertCircle, label: 'Requests', path: '/dashboard/bloodbank#requests' },
          { icon: Activity, label: 'Emergency Posts', path: '/dashboard/bloodbank#emergency' },
          { icon: BarChart, label: 'Analytics', path: '/dashboard/bloodbank#analytics' },
          { icon: Settings, label: 'Settings', path: '/dashboard/bloodbank#settings' },
        ];
      case 'admin':
        return [
          { icon: Home, label: 'Dashboard', path: '/dashboard/admin' },
          { icon: UserCog, label: 'User Management', path: '/dashboard/admin#users' },
          { icon: Building2, label: 'Organizations', path: '/dashboard/admin#orgs' },
          { icon: Droplets, label: 'Blood Stock', path: '/dashboard/admin#stock' },
          { icon: AlertCircle, label: 'Emergencies', path: '/dashboard/admin#emergencies' },
          { icon: BarChart, label: 'Reports', path: '/dashboard/admin#reports' },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <aside className="bg-sidebar w-64 min-h-screen border-r border-sidebar-border hidden lg:block">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-sidebar-foreground mb-6 capitalize">
          {user.role} Dashboard
        </h2>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname + location.hash === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all",
                  isActive 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md" 
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
