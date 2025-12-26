import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Droplet, Search, Heart, Shield, Activity, Users } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/5">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-primary p-6 rounded-3xl shadow-2xl animate-pulse">
                <Droplet className="h-16 w-16 text-primary-foreground" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              Blood<span className="text-primary">Connect</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Connecting donors, hospitals, and blood banks to save lives through seamless blood donation management
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/register">
                <Button variant="hero" size="lg" className="text-lg px-8 py-6">
                  Get Started
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                  Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose BloodConnect?</h2>
            <p className="text-xl text-muted-foreground">A comprehensive platform for all your blood donation needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-2xl border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Search className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">Find Donors</h3>
              <p className="text-muted-foreground">
                Quickly search for blood donors by type and location when you need them most.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-destructive/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Heart className="h-7 w-7 text-destructive" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">Emergency Alerts</h3>
              <p className="text-muted-foreground">
                Post urgent blood requirements and instantly notify nearby donors and blood banks.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-500/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Activity className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">Manage Inventory</h3>
              <p className="text-muted-foreground">
                Hospitals and blood banks can efficiently manage their blood stock and track donations.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-green-500/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Users className="h-7 w-7 text-green-500" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">Community Network</h3>
              <p className="text-muted-foreground">
                Join a network of donors committed to making a difference in their community.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-purple-500/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Shield className="h-7 w-7 text-purple-500" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">Secure Platform</h3>
              <p className="text-muted-foreground">
                Your data is protected with enterprise-grade security and privacy measures.
              </p>
            </div>

            <div className="bg-background p-8 rounded-2xl border border-border shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-orange-500/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Droplet className="h-7 w-7 text-orange-500" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-3">Real-time Updates</h3>
              <p className="text-muted-foreground">
                Stay informed with real-time notifications about donation opportunities and requests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6">
            Ready to Save Lives?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Join thousands of donors, hospitals, and blood banks making a difference every day.
          </p>
          <Link to="/register">
            <Button variant="secondary" size="lg" className="text-lg px-10 py-6 shadow-xl hover:shadow-2xl">
              Register Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Droplet className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold text-foreground">BloodConnect</span>
              </div>
              <p className="text-muted-foreground">
                Bridging the gap between blood donors and those in need.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-3">Quick Links</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/emergencies" className="hover:text-primary transition-colors">Emergency Board</Link></li>
                <li><Link to="/login" className="hover:text-primary transition-colors">Login</Link></li>
                <li><Link to="/register" className="hover:text-primary transition-colors">Register</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-3">Contact</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Email: contact@bloodconnect.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Available 24/7 for emergencies</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 BloodConnect. All rights reserved. Saving lives together.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
