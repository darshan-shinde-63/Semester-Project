import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import StockTable from '@/components/StockTable';
import EmergencyForm from '@/components/EmergencyForm';
import { useAuth } from '@/contexts/AuthContext';
import { Database, AlertCircle, TrendingUp, Package } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const BloodBankDashboard = () => {
  const { user } = useAuth();

  const pendingRequests = [
    { id: '1', requester: 'City Hospital', bloodType: 'O-', units: 3, urgency: 'critical', date: '2025-10-10' },
    { id: '2', requester: 'Memorial Hospital', bloodType: 'A+', units: 2, urgency: 'high', date: '2025-10-10' },
    { id: '3', requester: 'John Doe', bloodType: 'B+', units: 1, urgency: 'medium', date: '2025-10-09' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Blood Bank Dashboard</h1>
              <p className="text-muted-foreground">{user?.name} - Inventory Management</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Units</p>
                    <p className="text-2xl font-bold text-foreground">187</p>
                  </div>
                  <Package className="h-10 w-10 text-primary opacity-20" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Pending Requests</p>
                    <p className="text-2xl font-bold text-foreground">3</p>
                  </div>
                  <AlertCircle className="h-10 w-10 text-destructive opacity-20" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Fulfilled Today</p>
                    <p className="text-2xl font-bold text-foreground">8</p>
                  </div>
                  <TrendingUp className="h-10 w-10 text-green-500 opacity-20" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Critical Stock</p>
                    <p className="text-2xl font-bold text-destructive">3 Types</p>
                  </div>
                  <AlertCircle className="h-10 w-10 text-destructive opacity-20" />
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="space-y-6">
              <div id="inventory">
                <StockTable />
              </div>

              <div id="requests">
                <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-6 w-6 text-destructive" />
                      <h3 className="text-xl font-semibold text-card-foreground">Pending Fulfillment Requests</h3>
                    </div>
                    <Button variant="outline" size="sm">View All</Button>
                  </div>
                  
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Requester</TableHead>
                        <TableHead>Blood Type</TableHead>
                        <TableHead>Units</TableHead>
                        <TableHead>Urgency</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pendingRequests.map((request) => (
                        <TableRow key={request.id}>
                          <TableCell className="font-medium">{request.requester}</TableCell>
                          <TableCell className="font-bold text-destructive">{request.bloodType}</TableCell>
                          <TableCell>{request.units}</TableCell>
                          <TableCell>
                            <Badge 
                              variant={
                                request.urgency === 'critical' ? 'destructive' : 
                                request.urgency === 'high' ? 'default' : 'secondary'
                              }
                              className="capitalize"
                            >
                              {request.urgency}
                            </Badge>
                          </TableCell>
                          <TableCell>{request.date}</TableCell>
                          <TableCell className="text-right space-x-2">
                            <Button variant="default" size="sm">Approve</Button>
                            <Button variant="outline" size="sm">Reject</Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              <div id="emergency">
                <EmergencyForm />
              </div>

              <div id="analytics">
                <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold text-card-foreground">Inventory Analytics</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((type) => (
                      <div key={type} className="p-4 border border-border rounded-lg">
                        <p className="text-2xl font-bold text-destructive mb-1">{type}</p>
                        <p className="text-sm text-muted-foreground">
                          {Math.floor(Math.random() * 50) + 10} units
                        </p>
                      </div>
                    ))}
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

export default BloodBankDashboard;
