import { AlertCircle, Phone, MapPin, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface Emergency {
  id: string;
  bloodType: string;
  hospital: string;
  urgency: 'critical' | 'high' | 'medium';
  location: string;
  timePosted: string;
  unitsNeeded: number;
  contactNumber: string;
}

const mockEmergencies: Emergency[] = [
  {
    id: '1',
    bloodType: 'O-',
    hospital: 'City General Hospital',
    urgency: 'critical',
    location: 'Downtown, City',
    timePosted: '15 mins ago',
    unitsNeeded: 3,
    contactNumber: '+1234567890'
  },
  {
    id: '2',
    bloodType: 'A+',
    hospital: 'Memorial Hospital',
    urgency: 'high',
    location: 'Westside, City',
    timePosted: '1 hour ago',
    unitsNeeded: 2,
    contactNumber: '+1234567891'
  },
  {
    id: '3',
    bloodType: 'B+',
    hospital: 'St. Mary Medical Center',
    urgency: 'medium',
    location: 'Eastside, City',
    timePosted: '3 hours ago',
    unitsNeeded: 1,
    contactNumber: '+1234567892'
  }
];

const EmergencyList = () => {
  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'destructive';
      case 'high': return 'default';
      case 'medium': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-4">
      {mockEmergencies.map((emergency) => (
        <div key={emergency.id} className="bg-card p-6 rounded-xl border border-border shadow-md hover:shadow-lg transition-shadow">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <AlertCircle className="h-5 w-5 text-destructive" />
                <h3 className="text-lg font-semibold text-card-foreground">{emergency.hospital}</h3>
                <Badge variant={getUrgencyColor(emergency.urgency)} className="capitalize">
                  {emergency.urgency}
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="font-semibold text-destructive text-lg">{emergency.bloodType}</span>
                  <span>• {emergency.unitsNeeded} units needed</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {emergency.location}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  {emergency.contactNumber}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {emergency.timePosted}
                </div>
              </div>
            </div>
            
            <Button variant="default" className="md:self-center">
              Offer to Donate
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmergencyList;
