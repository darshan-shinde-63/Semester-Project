import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useToast } from '@/hooks/use-toast';
import { AlertCircle } from 'lucide-react';

const EmergencyForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    bloodType: '',
    hospital: '',
    urgency: 'high',
    unitsNeeded: '',
    contactNumber: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Emergency Posted:', formData);
    toast({
      title: "Emergency Posted Successfully!",
      description: "Your request has been sent to nearby donors and blood banks.",
    });
    setFormData({
      bloodType: '',
      hospital: '',
      urgency: 'high',
      unitsNeeded: '',
      contactNumber: '',
      message: ''
    });
  };

  return (
    <div className="bg-card p-6 rounded-xl shadow-lg border border-border">
      <div className="flex items-center gap-2 mb-4">
        <AlertCircle className="h-6 w-6 text-destructive" />
        <h3 className="text-xl font-semibold text-card-foreground">Post Emergency Request</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="bloodType">Blood Type Required*</Label>
          <Select value={formData.bloodType} onValueChange={(value) => setFormData({...formData, bloodType: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Select blood type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="A+">A+</SelectItem>
              <SelectItem value="A-">A-</SelectItem>
              <SelectItem value="B+">B+</SelectItem>
              <SelectItem value="B-">B-</SelectItem>
              <SelectItem value="AB+">AB+</SelectItem>
              <SelectItem value="AB-">AB-</SelectItem>
              <SelectItem value="O+">O+</SelectItem>
              <SelectItem value="O-">O-</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="hospital">Hospital Name*</Label>
          <Input
            id="hospital"
            value={formData.hospital}
            onChange={(e) => setFormData({...formData, hospital: e.target.value})}
            placeholder="Enter hospital name"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="urgency">Urgency Level*</Label>
            <Select value={formData.urgency} onValueChange={(value) => setFormData({...formData, urgency: value})}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="unitsNeeded">Units Needed*</Label>
            <Input
              id="unitsNeeded"
              type="number"
              value={formData.unitsNeeded}
              onChange={(e) => setFormData({...formData, unitsNeeded: e.target.value})}
              placeholder="e.g., 2"
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="contactNumber">Contact Number*</Label>
          <Input
            id="contactNumber"
            type="tel"
            value={formData.contactNumber}
            onChange={(e) => setFormData({...formData, contactNumber: e.target.value})}
            placeholder="+1234567890"
            required
          />
        </div>

        <div>
          <Label htmlFor="message">Additional Details</Label>
          <Textarea
            id="message"
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            placeholder="Any additional information..."
            rows={3}
          />
        </div>

        <Button type="submit" className="w-full" variant="default">
          Post Emergency Request
        </Button>
      </form>
    </div>
  );
};

export default EmergencyForm;
