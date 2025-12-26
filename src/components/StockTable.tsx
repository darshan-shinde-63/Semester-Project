import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Plus, Minus, Edit } from 'lucide-react';
import { Badge } from './ui/badge';

interface BloodStock {
  bloodType: string;
  units: number;
  expiryDate?: string;
  status: 'sufficient' | 'low' | 'critical';
}

const mockStockData: BloodStock[] = [
  { bloodType: 'A+', units: 45, expiryDate: '2025-12-15', status: 'sufficient' },
  { bloodType: 'A-', units: 12, expiryDate: '2025-11-20', status: 'low' },
  { bloodType: 'B+', units: 32, expiryDate: '2025-12-01', status: 'sufficient' },
  { bloodType: 'B-', units: 8, expiryDate: '2025-10-28', status: 'critical' },
  { bloodType: 'AB+', units: 15, expiryDate: '2025-11-30', status: 'low' },
  { bloodType: 'AB-', units: 5, expiryDate: '2025-10-25', status: 'critical' },
  { bloodType: 'O+', units: 60, expiryDate: '2025-12-20', status: 'sufficient' },
  { bloodType: 'O-', units: 10, expiryDate: '2025-11-10', status: 'critical' },
];

const StockTable = () => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'sufficient':
        return <Badge className="bg-green-500 hover:bg-green-600">Sufficient</Badge>;
      case 'low':
        return <Badge variant="secondary">Low Stock</Badge>;
      case 'critical':
        return <Badge variant="destructive">Critical</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-md overflow-hidden">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="text-lg font-semibold text-card-foreground">Blood Inventory</h3>
        <Button variant="default" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Stock
        </Button>
      </div>
      
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold">Blood Type</TableHead>
              <TableHead className="font-semibold">Units Available</TableHead>
              <TableHead className="font-semibold">Expiry Date</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="font-semibold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockStockData.map((item) => (
              <TableRow key={item.bloodType}>
                <TableCell className="font-bold text-destructive">{item.bloodType}</TableCell>
                <TableCell>{item.units}</TableCell>
                <TableCell>{item.expiryDate}</TableCell>
                <TableCell>{getStatusBadge(item.status)}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm">
                      <Plus className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default StockTable;
