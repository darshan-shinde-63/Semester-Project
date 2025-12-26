import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import EmergencyForm from '@/components/EmergencyForm';
import StockTable from '@/components/StockTable';
import { useAuth } from '@/contexts/AuthContext';
import { Building2, Users, Droplets, Calendar, TrendingUp } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const HospitalDashboard = () => {
  const { user } = useAuth();

  const appointments = [
    { id: '1', donor: 'John Doe', bloodType: 'A+', date: '2025-10-12', time: '10:00 AM', status: 'confirmed' },
    { id: '2', donor: 'Jane Smith', bloodType: 'O+', date: '2025-10-13', time: '2:00 PM', status: 'pending' },
    { id: '3', donor: 'Mike Johnson', bloodType: 'B+', date: '2025-10-14', time: '11:00 AM', status: 'confirmed' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Hospital Dashboard</h1>
              <p className="text-muted-foreground">{user?.name} - Blood Management System</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Donors</p>
                    <p className="text-2xl font-bold text-foreground">342</p>
                  </div>
                  <Users className="h-10 w-10 text-primary opacity-20" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Blood Units</p>
                    <p className="text-2xl font-bold text-foreground">187</p>
                  </div>
                  <Droplets className="h-10 w-10 text-destructive opacity-20" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Appointments</p>
                    <p className="text-2xl font-bold text-foreground">12</p>
                  </div>
                  <Calendar className="h-10 w-10 text-green-500 opacity-20" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">This Month</p>
                    <p className="text-2xl font-bold text-foreground">+23%</p>
                  </div>
                  <TrendingUp className="h-10 w-10 text-green-500 opacity-20" />
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="space-y-6">
              <div id="emergency">
                <EmergencyForm />
              </div>

              <div id="stock">
                <StockTable />
              </div>

              <div id="appointments">
                <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-semibold text-card-foreground">Upcoming Appointments</h3>
                    </div>
                    <Button variant="outline" size="sm">View All</Button>
                  </div>
                  
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Donor Name</TableHead>
                        <TableHead>Blood Type</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {appointments.map((apt) => (
                        <TableRow key={apt.id}>
                          <TableCell className="font-medium">{apt.donor}</TableCell>
                          <TableCell className="font-bold text-destructive">{apt.bloodType}</TableCell>
                          <TableCell>{apt.date}</TableCell>
                          <TableCell>{apt.time}</TableCell>
                          <TableCell>
                            <Badge variant={apt.status === 'confirmed' ? 'default' : 'secondary'}>
                              {apt.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="outline" size="sm">
                              {apt.status === 'pending' ? 'Approve' : 'View'}
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              <div id="analytics">
                <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold text-card-foreground">Donation Analytics</h3>
                  </div>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <p>Analytics chart placeholder - Integration with charting library</p>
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

export default HospitalDashboard;
