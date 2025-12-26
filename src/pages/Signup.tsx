import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Droplet } from 'lucide-react';

const Signup = () => {
  const { role: roleParam } = useParams<{ role?: string }>();
  const role = (roleParam as 'individual' | 'hospital' | 'bloodbank') || 'individual';
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  });

  useEffect(() => {
    // if role param is not valid, default to individual
  }, [role]);

  const validate = () => {
    if (!formData.name || !formData.email || !formData.password) {
      toast({ title: 'Missing fields', description: 'Name, email and password are required.', variant: 'destructive' });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const payload = { ...formData, role };
      const res = await axios.post('/auth/signup', payload);
      if (res.status === 201 || res.status === 200) {
        toast({ title: 'Account created successfully!', description: 'Please log in.' });
        navigate(`/login/${role}`);
      } else {
        toast({ title: 'Signup failed', description: res.data?.message || 'Please try again.', variant: 'destructive' });
      }
    } catch (err: any) {
      const msg = err?.response?.data?.message;
      if (msg && /exists/i.test(msg)) {
        toast({ title: 'Account exists', description: 'Account already exists with this email.', variant: 'destructive' });
      } else {
        toast({ title: 'Signup error', description: msg || 'Please try again.', variant: 'destructive' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <div className="bg-primary p-4 rounded-2xl">
              <Droplet className="h-10 w-10 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-2xl font-bold">Create {role === 'individual' ? 'Individual' : role === 'hospital' ? 'Hospital' : 'Blood Bank'} Account</h1>
          <p className="text-sm text-muted-foreground">Fill in your details to create an account</p>
        </div>

        <div className="bg-card p-6 rounded-2xl border border-border shadow">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">{role === 'individual' ? 'Full Name' : role === 'hospital' ? 'Hospital Name' : 'Blood Bank Name'}</Label>
              <Input id="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
            </div>

            <div>
              <Label htmlFor="address">Address</Label>
              <Input id="address" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
            </div>

            <Button type="submit" variant="default" className="w-full">Create Account</Button>
          </form>

          <div className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account? <Link to={`/login/${role}`} className="text-primary font-medium hover:underline">Login here</Link>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link to="/">
            <Button variant="ghost" size="sm">← Back to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
