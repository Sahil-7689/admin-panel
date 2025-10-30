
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

const requests = [
  {
    id: "REQ-001",
    name: "Sunrise Hotel",
    type: "Hotel",
    date: "2024-07-30",
  },
  {
    id: "REQ-002",
    name: "City Tours",
    type: "Tour Operator",
    date: "2024-07-29",
  },
];

const approved = [
  {
    id: "APP-001",
    name: "Oceanic Resort",
    type: "Hotel",
    date: "2024-07-28",
  },
];

const denied = [
  {
    id: "DEN-001",
    name: "Adventure Rentals",
    type: "Vehicle Rental",
    date: "2024-07-27",
  },
];

export default function PartnersPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Partners" />
      <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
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
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {requests.map((req) => (
                      <TableRow key={req.id}>
                        <TableCell>{req.id}</TableCell>
                        <TableCell>{req.name}</TableCell>
                        <TableCell>{req.type}</TableCell>
                        <TableCell>{req.date}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="outline" size="sm" className="mr-2">
                            Approve
                          </Button>
                          <Button variant="destructive" size="sm">
                            Deny
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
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
                    {approved.map((partner) => (
                      <TableRow key={partner.id}>
                        <TableCell>{partner.id}</TableCell>
                        <TableCell>{partner.name}</TableCell>
                        <TableCell>{partner.type}</TableCell>
                        <TableCell>{partner.date}</TableCell>
                      </TableRow>
                    ))}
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
                    {denied.map((req) => (
                      <TableRow key={req.id}>
                        <TableCell>{req.id}</TableCell>
                        <TableCell>{req.name}</TableCell>
                        <TableCell>{req.type}</TableCell>
                        <TableCell>{req.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
