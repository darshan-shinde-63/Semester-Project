import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { Users, Building2, Droplets, AlertCircle, Shield, TrendingUp } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const AdminDashboard = () => {
  const { user } = useAuth();

  const pendingVerifications = [
    { id: '1', name: 'New City Hospital', type: 'hospital', date: '2025-10-09', status: 'pending' },
    { id: '2', name: 'Regional Blood Bank', type: 'bloodbank', date: '2025-10-08', status: 'pending' },
  ];

  const recentEmergencies = [
    { id: '1', hospital: 'City Hospital', bloodType: 'O-', urgency: 'critical', status: 'active' },
    { id: '2', hospital: 'Memorial Hospital', bloodType: 'A+', urgency: 'high', status: 'fulfilled' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <div className="flex items-center gap-3">
                <Shield className="h-8 w-8 text-primary" />
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
                  <p className="text-muted-foreground">System-wide overview and management</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Users</p>
                    <p className="text-2xl font-bold text-foreground">1,245</p>
                  </div>
                  <Users className="h-10 w-10 text-primary opacity-20" />
                </div>
                <p className="text-xs text-green-500 mt-2">+12% from last month</p>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Hospitals</p>
                    <p className="text-2xl font-bold text-foreground">42</p>
                  </div>
                  <Building2 className="h-10 w-10 text-blue-500 opacity-20" />
                </div>
                <p className="text-xs text-green-500 mt-2">+3 new this month</p>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Blood Banks</p>
                    <p className="text-2xl font-bold text-foreground">28</p>
                  </div>
                  <Droplets className="h-10 w-10 text-destructive opacity-20" />
                </div>
                <p className="text-xs text-green-500 mt-2">+2 verified</p>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Active Emergencies</p>
                    <p className="text-2xl font-bold text-destructive">7</p>
                  </div>
                  <AlertCircle className="h-10 w-10 text-destructive opacity-20" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Requires attention</p>
              </div>
            </div>

            {/* Main Content */}
            <div className="space-y-6">
              <div id="users">
                <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Shield className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-semibold text-card-foreground">Pending Verifications</h3>
                    </div>
                    <Button variant="outline" size="sm">View All</Button>
                  </div>
                  
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Organization Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Submission Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pendingVerifications.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">{item.name}</TableCell>
                          <TableCell className="capitalize">
                            <Badge variant="secondary">{item.type}</Badge>
                          </TableCell>
                          <TableCell>{item.date}</TableCell>
                          <TableCell>
                            <Badge variant="default">Pending</Badge>
                          </TableCell>
                          <TableCell className="text-right space-x-2">
                            <Button variant="default" size="sm">Approve</Button>
                            <Button variant="outline" size="sm">Review</Button>
                            <Button variant="destructive" size="sm">Reject</Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div id="stock">
                  <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                    <div className="flex items-center gap-2 mb-4">
                      <Droplets className="h-6 w-6 text-destructive" />
                      <h3 className="text-xl font-semibold text-card-foreground">Blood Stock Summary</h3>
                    </div>
                    
                    <div className="space-y-3">
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((type) => {
                        const units = Math.floor(Math.random() * 200) + 50;
                        const status = units > 150 ? 'sufficient' : units > 80 ? 'low' : 'critical';
                        
                        return (
                          <div key={type} className="flex items-center justify-between p-3 border border-border rounded-lg">
                            <div className="flex items-center gap-3">
                              <span className="font-bold text-destructive text-lg w-12">{type}</span>
                              <div className="flex-1">
                                <div className="h-2 bg-secondary rounded-full overflow-hidden w-32">
                                  <div 
                                    className={`h-full ${
                                      status === 'sufficient' ? 'bg-green-500' : 
                                      status === 'low' ? 'bg-yellow-500' : 'bg-red-500'
                                    }`}
                                    style={{ width: `${(units / 250) * 100}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                            <span className="text-sm font-medium">{units} units</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div id="emergencies">
                  <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                    <div className="flex items-center gap-2 mb-4">
                      <AlertCircle className="h-6 w-6 text-destructive" />
                      <h3 className="text-xl font-semibold text-card-foreground">Recent Emergencies</h3>
                    </div>
                    
                    <div className="space-y-3">
                      {recentEmergencies.map((emergency) => (
                        <div key={emergency.id} className="p-4 border border-border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold">{emergency.hospital}</span>
                            <Badge 
                              variant={emergency.status === 'active' ? 'destructive' : 'secondary'}
                              className="capitalize"
                            >
                              {emergency.status}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>Blood Type: <span className="font-bold text-destructive">{emergency.bloodType}</span></span>
                            <Badge variant="default" className="capitalize">{emergency.urgency}</Badge>
                          </div>
                          {emergency.status === 'active' && (
                            <Button variant="outline" size="sm" className="w-full mt-3">
                              View Details
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div id="reports">
                <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold text-card-foreground">System Reports & Analytics</h3>
                  </div>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <p>Analytics dashboard - Integration with charting library</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
