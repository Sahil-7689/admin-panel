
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { KycForm } from "@/components/partners/kyc-form";
import { Badge } from "@/components/ui/badge";

type KycData = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  streetAddress: string;
  city: string;
  pincode: string;
  state: string;
  gstNumber?: string;
  businessId?: string;
  idProofType?: string;
  businessDescription: string;
  status: 'pending' | 'approved' | 'denied';
  requestDate: string;
};

const initialRequests: KycData[] = [
  {
    id: "REQ-001",
    fullName: "John Doe",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    businessName: "JD Enterprises",
    businessType: "Hotel",
    streetAddress: "123 Main St",
    city: "Anytown",
    pincode: "12345",
    state: "California",
    gstNumber: "22AAAAA0000A1Z5",
    businessDescription: "A sample business description for the purpose of this demo.",
    status: 'pending',
    requestDate: '2024-07-30'
  },
];

export default function PartnersPage() {
  const [requests, setRequests] = useState<KycData[]>(initialRequests);
  const [selectedRequest, setSelectedRequest] = useState<KycData | null>(null);
  const [isKycFormOpen, setIsKycFormOpen] = useState(false);

  const handleStatusChange = (id: string, status: 'approved' | 'denied') => {
    setRequests(prev => prev.map(req => req.id === id ? { ...req, status } : req));
    setSelectedRequest(null);
  };
  
  const handleViewDetails = (request: KycData) => {
    setSelectedRequest(request);
  };

  const handleAddNewRequest = (newRequestData: Omit<KycData, 'id' | 'status' | 'requestDate'>) => {
    const newRequest: KycData = {
      ...newRequestData,
      id: `REQ-${String(requests.length + 1).padStart(3, '0')}`,
      status: 'pending',
      requestDate: new Date().toISOString().split('T')[0],
    };
    setRequests(prev => [newRequest, ...prev]);
    setIsKycFormOpen(false);
  };


  const pendingRequests = requests.filter(r => r.status === 'pending');
  const approvedPartners = requests.filter(r => r.status === 'approved');
  const deniedPartners = requests.filter(r => r.status === 'denied');

  return (
    <div className="flex flex-col">
      <PageHeader title="Partners" />
      <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex justify-end mb-4">
            <Button onClick={() => setIsKycFormOpen(true)}>New Partner KYC</Button>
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
                <CardTitle>Partner Requests</CardTitle>
                <CardDescription>
                  Review and process new partner applications.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Business Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Request Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingRequests.length > 0 ? pendingRequests.map((req) => (
                      <TableRow key={req.id}>
                        <TableCell>{req.id}</TableCell>
                        <TableCell>{req.businessName}</TableCell>
                        <TableCell>{req.businessType}</TableCell>
                        <TableCell>{req.requestDate}</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => handleViewDetails(req)}>View Details</Button>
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
                <CardTitle>Approved Partners</CardTitle>
                <CardDescription>
                  Manage existing and approved partners.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Partner ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Approval Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                  {approvedPartners.length > 0 ? approvedPartners.map((partner) => (
                      <TableRow key={partner.id}>
                        <TableCell>{partner.id}</TableCell>
                        <TableCell>{partner.businessName}</TableCell>
                        <TableCell>{partner.businessType}</TableCell>
                        <TableCell>{partner.requestDate}</TableCell>
                      </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={4} className="text-center">No approved partners.</TableCell>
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
                <CardTitle>Denied Partners</CardTitle>
                <CardDescription>
                  History of denied partner applications.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Denial Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                  {deniedPartners.length > 0 ? deniedPartners.map((req) => (
                      <TableRow key={req.id}>
                        <TableCell>{req.id}</TableCell>
                        <TableCell>{req.businessName}</TableCell>
                        <TableCell>{req.businessType}</TableCell>
                        <TableCell>{req.requestDate}</TableCell>
                      </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={4} className="text-center">No denied partners.</TableCell>
                        </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* View Details Dialog */}
        <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                <DialogTitle>Partner KYC Details - {selectedRequest?.businessName}</DialogTitle>
                <DialogDescription>
                    Review the information below and approve or deny the request.
                </DialogDescription>
                </DialogHeader>
                {selectedRequest && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto p-4">
                        <h4 className="font-semibold col-span-full text-lg border-b pb-2">Basic Information</h4>
                        <p><strong>Full Name:</strong> {selectedRequest.fullName}</p>
                        <p><strong>Email:</strong> {selectedRequest.email}</p>
                        <p><strong>Phone:</strong> {selectedRequest.phone}</p>
                        <p><strong>Business Name:</strong> {selectedRequest.businessName}</p>
                        <p><strong>Business Type:</strong> {selectedRequest.businessType}</p>
                        
                        <h4 className="font-semibold col-span-full text-lg border-b pb-2 mt-4">Address Details</h4>
                        <p><strong>Street Address:</strong> {selectedRequest.streetAddress}</p>
                        <p><strong>City:</strong> {selectedRequest.city}</p>
                        <p><strong>Pincode:</strong> {selectedRequest.pincode}</p>
                        <p><strong>State:</strong> {selectedRequest.state}</p>

                        <h4 className="font-semibold col-span-full text-lg border-b pb-2 mt-4">Business Verification</h4>
                        <p><strong>GST Number:</strong> {selectedRequest.gstNumber || 'N/A'}</p>
                        <p><strong>Business ID:</strong> {selectedRequest.businessId || 'N/A'}</p>
                        <p><strong>ID Proof Type:</strong> {selectedRequest.idProofType || 'N/A'}</p>
                        <p><strong>ID Proof:</strong> <Button variant="link">(view_document.pdf)</Button></p>
                        <p><strong>Profile Photo:</strong> <Button variant="link">(view_photo.jpg)</Button></p>

                        <h4 className="font-semibold col-span-full text-lg border-b pb-2 mt-4">About Business</h4>
                        <p className="col-span-full">{selectedRequest.businessDescription}</p>
                    </div>
                )}
                <DialogFooter>
                    <Button variant="outline" onClick={() => setSelectedRequest(null)}>Close</Button>
                    <Button variant="destructive" onClick={() => handleStatusChange(selectedRequest!.id, 'denied')}>Deny</Button>
                    <Button onClick={() => handleStatusChange(selectedRequest!.id, 'approved')}>Approve</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
        
        {/* New KYC Form Dialog */}
        <Dialog open={isKycFormOpen} onOpenChange={setIsKycFormOpen}>
            <DialogContent className="max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Partner KYC</DialogTitle>
                    <DialogDescription>Complete your profile to start listing.</DialogDescription>
                </DialogHeader>
                <KycForm onSubmit={handleAddNewRequest} onCancel={() => setIsKycFormOpen(false)} />
            </DialogContent>
        </Dialog>

      </main>
    </div>
  );
}
