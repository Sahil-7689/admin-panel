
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
import { PackageForm } from "@/components/packages/package-form";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Check, Clock, Utensils, X } from "lucide-react";


type ItineraryDay = {
    dayNumber: number;
    title: string;
    description: string;
    meals: string[];
    overnightCity?: string;
};

type PackageData = {
    id: string;
    status: 'pending' | 'approved' | 'denied';
    requestDate: string;
    tourTitle: string;
    tourType: 'oneDay' | 'multiDay' | 'custom';
    durationDays: number;
    durationNights?: number;
    shortDescription: string;
    highlights?: string[];
    itinerary: ItineraryDay[];
    inclusions: string[];
    exclusions?: string[];
    basePricePerPerson: number;
    startCity: string;
    endCity: string;
    operatorName: string;
    contactPhone: string;
    contactEmail: string;
};

const initialPackages: PackageData[] = [
    {
        id: 'PKG-001',
        status: 'approved',
        requestDate: '2024-07-20',
        tourTitle: 'Golden Triangle Delight',
        tourType: 'multiDay',
        durationDays: 5,
        durationNights: 4,
        shortDescription: 'Explore the iconic cities of Delhi, Agra, and Jaipur.',
        highlights: ['Taj Mahal', 'Amber Fort', 'Qutub Minar'],
        itinerary: [
            { dayNumber: 1, title: 'Arrival in Delhi', description: 'Arrive and check in to the hotel.', meals: ['dinner'], overnightCity: 'Delhi' },
            { dayNumber: 2, title: 'Delhi Sightseeing', description: 'Visit India Gate and Humayun\'s Tomb.', meals: ['breakfast', 'lunch'], overnightCity: 'Delhi' },
        ],
        inclusions: ['Accommodation', 'Breakfast', 'Private Car'],
        basePricePerPerson: 25000,
        startCity: 'Delhi',
        endCity: 'Jaipur',
        operatorName: 'India Tours Inc.',
        contactPhone: '9988776655',
        contactEmail: 'contact@indiatours.com'
    },
    {
        id: 'PKG-002',
        status: 'pending',
        requestDate: '2024-07-28',
        tourTitle: 'Kerala Backwaters Escape',
        tourType: 'multiDay',
        durationDays: 7,
        durationNights: 6,
        shortDescription: 'A serene journey through the backwaters of Kerala in a houseboat.',
        highlights: ['Houseboat Stay', 'Munnar Tea Gardens', 'Kochi Culture'],
        itinerary: [
            { dayNumber: 1, title: 'Arrival in Kochi', description: 'Arrival and transfer to Munnar.', meals: ['dinner'], overnightCity: 'Munnar' },
            { dayNumber: 2, title: 'Munnar Exploration', description: 'Explore the lush tea plantations.', meals: ['breakfast'], overnightCity: 'Munnar' },
            { dayNumber: 3, title: 'To Thekkady', description: 'Drive to Thekkady, home of Periyar National Park.', meals: ['breakfast'], overnightCity: 'Thekkady' },
        ],
        inclusions: ['Houseboat accommodation for 1 night', 'All meals on houseboat', 'All transfers'],
        exclusions: ['Flights', 'Entry fees to monuments'],
        basePricePerPerson: 35000,
        startCity: 'Kochi',
        endCity: 'Kochi',
        operatorName: 'Kerala Adventures',
        contactPhone: '9123456780',
        contactEmail: 'info@keralaadventures.com'
    },
    {
        id: 'PKG-003',
        status: 'denied',
        requestDate: '2024-07-15',
        tourTitle: 'Mumbai City Tour',
        tourType: 'oneDay',
        durationDays: 1,
        shortDescription: 'A one-day tour of Mumbai\'s most famous landmarks.',
        itinerary: [{ dayNumber: 1, title: 'Full Day Tour', description: 'Visit Gateway of India, Marine Drive, and more.', meals: ['lunch']}],
        inclusions: ['AC Car', 'Guide'],
        basePricePerPerson: 4000,
        startCity: 'Mumbai',
        endCity: 'Mumbai',
        operatorName: 'Mumbai Darshan',
        contactPhone: '7778889990',
        contactEmail: 'mumbai@darshan.com'
    },
];


export default function PackagesPage() {
    const [packages, setPackages] = useState<PackageData[]>(initialPackages);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<PackageData | null>(null);

    const handleAddNewPackage = (newPackageData: any) => {
        const newPackage: PackageData = {
            ...newPackageData,
            id: `PKG-${String(packages.length + 1).padStart(3, '0')}`,
            status: 'pending' as const,
            requestDate: new Date().toISOString(),
            durationDays: parseInt(newPackageData.durationDays, 10),
            basePricePerPerson: parseFloat(newPackageData.basePricePerPerson),
             inclusions: newPackageData.inclusions.map((item: {value: string}) => item.value),
            exclusions: newPackageData.exclusions.map((item: {value: string}) => item.value),
            highlights: newPackageData.highlights.split(',').map((h: string) => h.trim()),
        };
        setPackages(prev => [newPackage, ...prev]);
        setIsFormOpen(false);
    };

    const handleStatusChange = (id: string, status: 'approved' | 'denied') => {
        setPackages(prev => prev.map(req => req.id === id ? { ...req, status } : req));
        setSelectedRequest(null);
    };

    const pendingRequests = packages.filter(v => v.status === 'pending');
    const approvedPackages = packages.filter(v => v.status === 'approved');
    const deniedPackages = packages.filter(v => v.status === 'denied');


  return (
    <div className="flex flex-col">
      <PageHeader title="Packages" />
      <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex justify-end mb-4">
            <Button onClick={() => setIsFormOpen(true)}>Add New Package</Button>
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
                        <CardTitle>Package Requests</CardTitle>
                        <CardDescription>Review and process new tour package applications.</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Package ID</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Duration</TableHead>
                                <TableHead>Request Date</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pendingRequests.length > 0 ? pendingRequests.map((pkg) => (
                            <TableRow key={pkg.id}>
                                <TableCell>{pkg.id}</TableCell>
                                <TableCell>{pkg.tourTitle}</TableCell>
                                <TableCell>{pkg.durationDays}D / {pkg.durationNights || pkg.durationDays - 1}N</TableCell>
                                <TableCell>{format(new Date(pkg.requestDate), 'PPP')}</TableCell>
                                <TableCell>
                                    <Button variant="outline" size="sm" onClick={() => setSelectedRequest(pkg)}>View Details</Button>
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
                        <CardTitle>Approved Packages</CardTitle>
                        <CardDescription>Manage all approved tour packages.</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Package ID</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Operator</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {approvedPackages.length > 0 ? approvedPackages.map((pkg) => (
                            <TableRow key={pkg.id}>
                                <TableCell>{pkg.id}</TableCell>
                                <TableCell>{pkg.tourTitle}</TableCell>
                                <TableCell>{pkg.operatorName}</TableCell>
                                <TableCell>₹{pkg.basePricePerPerson.toLocaleString()}</TableCell>
                                <TableCell>
                                    <Button variant="outline" size="sm">Edit</Button>
                                </TableCell>
                            </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">No approved packages.</TableCell>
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
                        <CardTitle>Denied Packages</CardTitle>
                        <CardDescription>History of denied package applications.</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Package ID</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Operator</TableHead>
                                <TableHead>Denial Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {deniedPackages.length > 0 ? deniedPackages.map((pkg) => (
                            <TableRow key={pkg.id}>
                                <TableCell>{pkg.id}</TableCell>
                                <TableCell>{pkg.tourTitle}</TableCell>
                                <TableCell>{pkg.operatorName}</TableCell>
                                <TableCell>{format(new Date(pkg.requestDate), 'PPP')}</TableCell>
                            </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center">No denied packages.</TableCell>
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
                    <DialogTitle>Add New Tour Package</DialogTitle>
                    <DialogDescription>Fill out the details to create a new tour package.</DialogDescription>
                </DialogHeader>
                <PackageForm onSubmit={handleAddNewPackage} onCancel={() => setIsFormOpen(false)} />
            </DialogContent>
        </Dialog>

        <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
            <DialogContent className="max-w-4xl">
                <DialogHeader>
                    <DialogTitle>{selectedRequest?.tourTitle}</DialogTitle>
                    <DialogDescription>
                        Review the package details below and approve or deny the request.
                    </DialogDescription>
                </DialogHeader>
                {selectedRequest && (
                    <ScrollArea className="max-h-[70vh] p-1">
                        <div className="space-y-6 p-4">
                            
                            <h4 className="font-semibold text-lg border-b pb-2">Overview</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <p><strong>Duration:</strong> {selectedRequest.durationDays}D / {selectedRequest.durationNights || selectedRequest.durationDays - 1}N</p>
                                <p><strong>Type:</strong> <span className="capitalize">{selectedRequest.tourType}</span></p>
                                <p><strong>Price/Person:</strong> ₹{selectedRequest.basePricePerPerson.toLocaleString()}</p>
                                <p><strong>Start City:</strong> {selectedRequest.startCity}</p>
                                <p><strong>End City:</strong> {selectedRequest.endCity}</p>
                            </div>
                            <div>
                                <strong>Highlights:</strong>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {selectedRequest.highlights?.map(h => <Badge key={h} variant="secondary">{h}</Badge>)}
                                </div>
                            </div>
                            
                            <h4 className="font-semibold text-lg border-b pb-2 mt-4">Itinerary</h4>
                            <div className="space-y-4">
                                {selectedRequest.itinerary.map(day => (
                                    <div key={day.dayNumber} className="flex gap-4">
                                        <div className="flex flex-col items-center">
                                            <div className="bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold">{day.dayNumber}</div>
                                            <div className="w-px h-full bg-border"></div>
                                        </div>
                                        <div>
                                            <h5 className="font-semibold">{day.title}</h5>
                                            <p className="text-sm text-muted-foreground mt-1">{day.description}</p>
                                            <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                                                <div className="flex items-center gap-1">
                                                    <Utensils className="w-3 h-3" />
                                                    {day.meals.join(', ') || 'None'}
                                                </div>
                                                {day.overnightCity && <div className="flex items-center gap-1"><Clock className="w-3 h-3" /> Overnight: {day.overnightCity}</div>}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <h4 className="font-semibold text-lg border-b pb-2 mt-4">Inclusions & Exclusions</h4>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <h5 className="font-semibold mb-2">Inclusions</h5>
                                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                        {selectedRequest.inclusions.map((item, i) => <li key={i} className="flex items-start"><Check className="w-4 h-4 mr-2 mt-1 text-green-500 shrink-0"/>{item}</li>)}
                                    </ul>
                                </div>
                                {selectedRequest.exclusions && selectedRequest.exclusions.length > 0 && (
                                    <div>
                                        <h5 className="font-semibold mb-2">Exclusions</h5>
                                        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                            {selectedRequest.exclusions.map((item, i) => <li key={i} className="flex items-start"><X className="w-4 h-4 mr-2 mt-1 text-red-500 shrink-0"/>{item}</li>)}
                                        </ul>
                                    </div>
                                )}
                            </div>

                             <h4 className="font-semibold text-lg border-b pb-2 mt-4">Operator Details</h4>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <p><strong>Operator:</strong> {selectedRequest.operatorName}</p>
                                <p><strong>Phone:</strong> {selectedRequest.contactPhone}</p>
                                <p><strong>Email:</strong> {selectedRequest.contactEmail}</p>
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
