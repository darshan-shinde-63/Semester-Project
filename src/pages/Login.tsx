import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Droplet, Lock, Mail } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { toast } = useToast();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { role: roleParam } = useParams<{ role?: string }>();
  const [role, setRole] = useState<'individual' | 'hospital' | 'bloodbank' | 'admin'>(
    (roleParam as any) || 'individual'
  );

  useEffect(() => {
    if (roleParam) {
      const r = roleParam as 'individual' | 'hospital' | 'bloodbank' | 'admin';
      setRole(r);
    }
  }, [roleParam]);

  // Add human readable labels and route map for role-based dashboards
  const roleLabels: Record<typeof role, string> = {
    individual: 'Donor / Recipient',
    hospital: 'Hospital',
    bloodbank: 'Blood Bank',
    admin: 'Administrator',
  };

  const routeMap: Record<typeof role, string> = {
    individual: '/dashboard/individual',
    hospital: '/dashboard/hospital',
    bloodbank: '/dashboard/bloodbank',
    admin: '/admin/dashboard',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await login(email, password, role);
      toast({
        title: "Login Successful!",
        description: `Welcome back, ${roleLabels[role]}.`,
      });
      // Navigate to the role-specific dashboard
      navigate(routeMap[role]);
    } catch (error) {
      toast({
        title: "Login Failed",
        description: "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-primary p-4 rounded-2xl">
              <Droplet className="h-10 w-10 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to your BloodConnect account</p>
        </div>

        <div className="bg-card p-8 rounded-2xl border border-border shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="role">Account Type</Label>
              <Select value={role} onValueChange={(value: any) => setRole(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="individual">Individual (Donor/Recipient)</SelectItem>
                  <SelectItem value="hospital">Hospital</SelectItem>
                  <SelectItem value="bloodbank">Blood Bank</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {/* show selected role label */}
            <div className="text-sm text-muted-foreground">
              Signing in as: <span className="font-medium">{roleLabels[role]}</span>
            </div>

            <Button type="submit" variant="default" className="w-full" size="lg">
              Sign In as {roleLabels[role]}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{' '}
              <Link to={`/signup/${role === 'admin' ? 'individual' : role}`} className="text-primary font-medium hover:underline">
                Create one
              </Link>
            </p>
            <div className="mt-3 text-xs text-muted-foreground">
              Tip: choose the correct account type from the dropdown before creating an account.
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link to="/">
            <Button variant="ghost" size="sm">
              ← Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
