import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const SearchBar = () => {
  const [bloodType, setBloodType] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = () => {
    console.log('Searching for:', { bloodType, location });
  };

  return (
    <div className="bg-card p-6 rounded-xl border border-border shadow-md">
      <h3 className="text-lg font-semibold text-card-foreground mb-4">Search Blood Donors</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Select value={bloodType} onValueChange={setBloodType}>
            <SelectTrigger>
              <SelectValue placeholder="Blood Type" />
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
          <Input
            placeholder="Enter location or city"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <Button onClick={handleSearch} variant="default" className="w-full">
          <Search className="h-4 w-4 mr-2" />
          Search Donors
        </Button>
      </div>

      {bloodType && (
        <div className="mt-6 space-y-3">
          <p className="text-sm text-muted-foreground font-medium">Available Donors ({bloodType}):</p>
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-4 border border-border rounded-lg hover:border-primary transition-colors">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold">Donor {i}</p>
                  <p className="text-sm text-muted-foreground">{location || 'City Center'} • Last donated: 3 months ago</p>
                </div>
                <Button variant="outline" size="sm">Contact</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
