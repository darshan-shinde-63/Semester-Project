import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import SearchBar from '@/components/SearchBar';
import EmergencyForm from '@/components/EmergencyForm';
import ProfileCard from '@/components/ProfileCard';
import { useAuth } from '@/contexts/AuthContext';
import { Heart, AlertCircle, Search, FileText } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const IndividualDashboard = () => {
  const { user } = useAuth();

  const myRequests = [
    { id: '1', type: 'Emergency', bloodType: 'A+', status: 'active', date: '2025-10-08', hospital: 'City Hospital' },
    { id: '2', type: 'Donation', bloodType: 'A+', status: 'completed', date: '2025-09-15', hospital: 'Memorial Hospital' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {user?.name}!</h1>
              <p className="text-muted-foreground">Your dashboard for managing blood donation activities</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Blood Type</p>
                    <p className="text-2xl font-bold text-destructive">{user?.bloodGroup}</p>
                  </div>
                  <Heart className="h-10 w-10 text-destructive opacity-20" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Active Requests</p>
                    <p className="text-2xl font-bold text-foreground">1</p>
                  </div>
                  <AlertCircle className="h-10 w-10 text-primary opacity-20" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Donations</p>
                    <p className="text-2xl font-bold text-foreground">5</p>
                  </div>
                  <Heart className="h-10 w-10 text-green-500 opacity-20" />
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div id="search">
                  <SearchBar />
                </div>

                <div id="emergency">
                  <EmergencyForm />
                </div>

                <div id="requests">
                  <div className="bg-card p-6 rounded-xl border border-border shadow-md">
                    <div className="flex items-center gap-2 mb-4">
                      <FileText className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-semibold text-card-foreground">My Requests</h3>
                    </div>
                    
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Type</TableHead>
                          <TableHead>Blood Type</TableHead>
                          <TableHead>Hospital</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {myRequests.map((request) => (
                          <TableRow key={request.id}>
                            <TableCell>{request.type}</TableCell>
                            <TableCell className="font-bold text-destructive">{request.bloodType}</TableCell>
                            <TableCell>{request.hospital}</TableCell>
                            <TableCell>{request.date}</TableCell>
                            <TableCell>
                              <Badge variant={request.status === 'active' ? 'default' : 'secondary'}>
                                {request.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>

              <div id="profile">
                <ProfileCard />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default IndividualDashboard;
