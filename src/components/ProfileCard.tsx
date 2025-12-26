import { User, Mail, Phone, MapPin, Droplet } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '@/contexts/AuthContext';

const ProfileCard = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="bg-card p-6 rounded-xl border border-border shadow-md">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 p-4 rounded-full">
            <User className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-card-foreground">{user.name}</h3>
            <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
          </div>
        </div>
        <Button variant="outline" size="sm">Edit Profile</Button>
      </div>

      <div className="space-y-3 mt-6">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Mail className="h-4 w-4" />
          <span className="text-sm">{user.email}</span>
        </div>
        
        {user.phone && (
          <div className="flex items-center gap-3 text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span className="text-sm">{user.phone}</span>
          </div>
        )}
        
        {user.bloodGroup && (
          <div className="flex items-center gap-3 text-muted-foreground">
            <Droplet className="h-4 w-4" />
            <span className="text-sm font-semibold text-destructive">{user.bloodGroup}</span>
          </div>
        )}
        
        {user.address && (
          <div className="flex items-center gap-3 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{user.address}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileCard;
