
'use client';

import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { VehicleForm } from "@/components/vehicles/vehicle-form";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, XCircle } from "lucide-react";

type VehicleData = {
    id: string;
    vehicleType: 'hatchback' | 'sedan' | 'suv' | 'muv' | 'tempo' | 'bus' | 'bike';
    make: string;
    model: string;
    year: number;
    status: 'pending' | 'approved' | 'denied';
    requestDate: string;
    variant?: string;
    transmission: 'manual' | 'automatic';
    fuelType: 'petrol' | 'diesel' | 'cng' | 'electric' | 'hybrid';
    seatingCapacity: number;
    airConditioner: 'yes' | 'no';
    baseFarePerKm: number;
    baseFarePerHour?: number;
    driverAllowancePerDay?: number;
    nightHaltCharges?: number;
    minKmsPerDay?: number;
    tollParkingExtra: 'yes' | 'no';
    operatingCities: string[];
    cancellationPolicy?: string;
    terms?: string;
    operatorName: string;
    contactPhone: string;
    contactEmail: string;
    gstNumber?: string;
};

const initialVehicles: VehicleData[] = [
    {
        id: 'VEH-001',
        vehicleType: 'suv',
        make: 'Toyota',
        model: 'Innova Crysta',
        year: 2023,
        status: 'approved',
        requestDate: '2024-07-25',
        variant: 'VX',
        transmission: 'manual',
        fuelType: 'diesel',
        seatingCapacity: 7,
        airConditioner: 'yes',
        baseFarePerKm: 18,
        driverAllowancePerDay: 300,
        tollParkingExtra: 'yes',
        operatingCities: ['Mumbai', 'Pune', 'Nashik'],
        operatorName: 'Suresh Travels',
        contactPhone: '9876543210',
        contactEmail: 'suresh@travels.com',
    },
    {
        id: 'VEH-002',
        vehicleType: 'sedan',
        make: 'Honda',
        model: 'City',
        year: 2024,
        status: 'pending',
        requestDate: '2024-07-29',
        transmission: 'automatic',
        fuelType: 'petrol',
        seatingCapacity: 5,
        airConditioner: 'yes',
        baseFarePerKm: 15,
        minKmsPerDay: 250,
        tollParkingExtra: 'yes',
        operatingCities: ['Delhi', 'Gurgaon', 'Noida'],
        cancellationPolicy: '100% refund if cancelled 24 hours prior.',
        operatorName: 'Delhi City Cabs',
        contactPhone: '9123456789',
        contactEmail: 'contact@delhicabs.com',
        gstNumber: '07ABCDE1234F1Z5',
    },
    {
        id: 'VEH-003',
        vehicleType: 'hatchback',
        make: 'Maruti Suzuki',
        model: 'Swift',
        year: 2022,
        status: 'denied',
        requestDate: '2024-07-10',
        transmission: 'manual',
        fuelType: 'petrol',
        seatingCapacity: 5,
        airConditioner: 'yes',
        baseFarePerKm: 12,
        tollParkingExtra: 'no',
        operatingCities: ['Bangalore'],
        operatorName: 'Local Rentals',
        contactPhone: '8887776665',
        contactEmail: 'local@rentals.com',
    },
];


export default function VehiclesPage() {
    const [vehicles, setVehicles] = useState<VehicleData[]>(initialVehicles);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<VehicleData | null>(null);

    const handleAddNewVehicle = (newVehicleData: any) => {
        const newVehicle: VehicleData = {
            ...newVehicleData,
            year: parseInt(newVehicleData.year, 10),
            seatingCapacity: parseInt(newVehicleData.seatingCapacity, 10),
            baseFarePerKm: parseFloat(newVehicleData.baseFarePerKm),
            operatingCities: newVehicleData.operatingCities.split(',').map((c: string) => c.trim()),
            id: `VEH-${String(vehicles.length + 1).padStart(3, '0')}`,
            status: 'pending' as const,
            requestDate: new Date().toISOString(),
        };
        setVehicles(prev => [newVehicle, ...prev]);
        setIsFormOpen(false);
    };

    const handleStatusChange = (id: string, status: 'approved' | 'denied') => {
        setVehicles(prev => prev.map(req => req.id === id ? { ...req, status } : req));
        setSelectedRequest(null);
    };

    const pendingRequests = vehicles.filter(v => v.status === 'pending');
    const approvedVehicles = vehicles.filter(v => v.status === 'approved');
    const deniedVehicles = vehicles.filter(v => v.status === 'denied');


  return (
    <div className="flex flex-col">
      <PageHeader title="Vehicles" />
      <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex justify-end mb-4">
            <Button onClick={() => setIsFormOpen(true)}>Add New Vehicle</Button>
        </div>
        <Tabs defaultValue="requests">
            <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="requests">Requests</TabsTrigger>
                <TabsTrigger value="approved">Approved</TabsTrigger>
                <TabsTrigger value="denied">Denied</TabsTrigger>
            </TabsList>
            
            <TabsContent value="requests">
                <Card>
                    <CardHeader>
                        <CardTitle>Vehicle Requests</CardTitle>
                        <CardDescription>Review and process new vehicle listing applications.</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Vehicle ID</TableHead>
                                <TableHead>Make & Model</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Request Date</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pendingRequests.length > 0 ? pendingRequests.map((vehicle) => (
                            <TableRow key={vehicle.id}>
                                <TableCell>{vehicle.id}</TableCell>
                                <TableCell>{vehicle.make} {vehicle.model}</TableCell>
                                <TableCell><Badge variant="outline" className="capitalize">{vehicle.vehicleType}</Badge></TableCell>
                                <TableCell>{format(new Date(vehicle.requestDate), 'PPP')}</TableCell>
                                <TableCell>
                                    <Button variant="outline" size="sm" onClick={() => setSelectedRequest(vehicle)}>View Details</Button>
                                </TableCell>
                            </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">No pending requests.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="approved">
                <Card>
                    <CardHeader>
                        <CardTitle>Approved Vehicles</CardTitle>
                        <CardDescription>Manage all approved vehicle listings.</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Vehicle ID</TableHead>
                                <TableHead>Make & Model</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Operator</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {approvedVehicles.length > 0 ? approvedVehicles.map((vehicle) => (
                            <TableRow key={vehicle.id}>
                                <TableCell>{vehicle.id}</TableCell>
                                <TableCell>{vehicle.make} {vehicle.model}</TableCell>
                                <TableCell><Badge variant="outline" className="capitalize">{vehicle.vehicleType}</Badge></TableCell>
                                <TableCell>{vehicle.operatorName}</TableCell>
                                <TableCell>
                                    <Button variant="outline" size="sm">Edit</Button>
                                </TableCell>
                            </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">No approved vehicles.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="denied">
                <Card>
                    <CardHeader>
                        <CardTitle>Denied Vehicles</CardTitle>
                        <CardDescription>History of denied vehicle applications.</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Vehicle ID</TableHead>
                                <TableHead>Make & Model</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Denial Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {deniedVehicles.length > 0 ? deniedVehicles.map((vehicle) => (
                            <TableRow key={vehicle.id}>
                                <TableCell>{vehicle.id}</TableCell>
                                <TableCell>{vehicle.make} {vehicle.model}</TableCell>
                                <TableCell><Badge variant="outline" className="capitalize">{vehicle.vehicleType}</Badge></TableCell>
                                <TableCell>{format(new Date(vehicle.requestDate), 'PPP')}</TableCell>
                            </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center">No denied vehicles.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>

        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogContent className="max-w-5xl">
                <DialogHeader>
                    <DialogTitle>Add New Vehicle</DialogTitle>
                    <DialogDescription>Fill out the details to add a new vehicle listing.</DialogDescription>
                </DialogHeader>
                <VehicleForm onSubmit={handleAddNewVehicle} onCancel={() => setIsFormOpen(false)} />
            </DialogContent>
        </Dialog>

        <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
            <DialogContent className="max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Vehicle Application - {selectedRequest?.make} {selectedRequest?.model}</DialogTitle>
                    <DialogDescription>Review the information below and approve or deny the request.</DialogDescription>
                </DialogHeader>
                {selectedRequest && (
                    <ScrollArea className="max-h-[70vh] p-1">
                        <div className="space-y-6 p-4">
                            <h4 className="font-semibold text-lg border-b pb-2">Basic Information</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <p><strong>Type:</strong> <span className="capitalize">{selectedRequest.vehicleType}</span></p>
                                <p><strong>Make:</strong> {selectedRequest.make}</p>
                                <p><strong>Model:</strong> {selectedRequest.model}</p>
                                <p><strong>Variant:</strong> {selectedRequest.variant || 'N/A'}</p>
                                <p><strong>Year:</strong> {selectedRequest.year}</p>
                                <p><strong>Transmission:</strong> <span className="capitalize">{selectedRequest.transmission}</span></p>
                                <p><strong>Fuel Type:</strong> <span className="capitalize">{selectedRequest.fuelType}</span></p>
                                <p><strong>Seating:</strong> {selectedRequest.seatingCapacity} seats</p>
                                <p><strong>AC:</strong> <span className="capitalize">{selectedRequest.airConditioner}</span></p>
                            </div>

                            <h4 className="font-semibold text-lg border-b pb-2 mt-4">Pricing Details</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <p><strong>Fare/Km:</strong> ₹{selectedRequest.baseFarePerKm}</p>
                                <p><strong>Fare/Hour:</strong> {selectedRequest.baseFarePerHour ? `₹${selectedRequest.baseFarePerHour}` : 'N/A'}</p>
                                <p><strong>Min Kms/Day:</strong> {selectedRequest.minKmsPerDay ? `${selectedRequest.minKmsPerDay}km` : 'N/A'}</p>
                                <p><strong>Driver Allowance:</strong> {selectedRequest.driverAllowancePerDay ? `₹${selectedRequest.driverAllowancePerDay}` : 'N/A'}</p>
                                <p><strong>Night Halt:</strong> {selectedRequest.nightHaltCharges ? `₹${selectedRequest.nightHaltCharges}` : 'N/A'}</p>
                                <p><strong>Toll/Parking:</strong> {selectedRequest.tollParkingExtra === 'yes' ? 
                                    <span className="flex items-center text-green-600"><CheckCircle2 className="w-4 h-4 mr-1"/> Extra</span> : 
                                    <span className="flex items-center text-red-600"><XCircle className="w-4 h-4 mr-1"/> Included</span>
                                }</p>
                            </div>

                            <h4 className="font-semibold text-lg border-b pb-2 mt-4">Availability & Policies</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <strong>Operating Cities:</strong>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {selectedRequest.operatingCities.map(city => <Badge key={city} variant="secondary">{city}</Badge>)}
                                    </div>
                                </div>
                                <p><strong>Cancellation:</strong> {selectedRequest.cancellationPolicy || 'N/A'}</p>
                                <p className="col-span-full"><strong>Terms:</strong> {selectedRequest.terms || 'N/A'}</p>
                            </div>

                             <h4 className="font-semibold text-lg border-b pb-2 mt-4">Operator Details</h4>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <p><strong>Operator Name:</strong> {selectedRequest.operatorName}</p>
                                <p><strong>Phone:</strong> {selectedRequest.contactPhone}</p>
                                <p><strong>Email:</strong> {selectedRequest.contactEmail}</p>
                                <p><strong>GST Number:</strong> {selectedRequest.gstNumber || 'N/A'}</p>
                            </div>
                        </div>
                    </ScrollArea>
                )}
                <DialogFooter className="mt-4">
                    <Button variant="outline" onClick={() => setSelectedRequest(null)}>Close</Button>
                    <Button variant="destructive" onClick={() => handleStatusChange(selectedRequest!.id, 'denied')}>Deny</Button>
                    <Button onClick={() => handleStatusChange(selectedRequest!.id, 'approved')}>Approve</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}

    