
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { AffiliateForm } from "@/components/affiliates/affiliate-form";
import { MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { Affiliate } from "@/types";


const initialAffiliates: Affiliate[] = [
    {
        id: 'AFF-001',
        name: 'CashKaro',
        status: 'active',
        trackingLink: 'https://cashkaro.com/r=12345',
        commissionRate: 5,
        conversions: 120,
        earnings: 25000,
    },
    {
        id: 'AFF-002',
        name: 'Amazon Associates',
        status: 'active',
        trackingLink: 'https://amazon.com/tag=your-tag-20',
        commissionRate: 3.5,
        conversions: 350,
        earnings: 75000,
    },
    {
        id: 'AFF-003',
        name: 'Flipkart',
        status: 'paused',
        trackingLink: 'https://flipkart.com/aff-id=fk-your-id',
        commissionRate: 4,
        conversions: 80,
        earnings: 15000,
    },
    {
        id: 'AFF-004',
        name: 'Myntra',
        status: 'inactive',
        trackingLink: 'https://myntra.com/affiliate=123',
        commissionRate: 8,
        conversions: 0,
        earnings: 0,
    },
];


export default function AffiliatesPage() {
    const [affiliates, setAffiliates] = useState<Affiliate[]>(initialAffiliates);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingAffiliate, setEditingAffiliate] = useState<Affiliate | null>(null);

    const handleFormSubmit = (data: Omit<Affiliate, 'id' | 'conversions' | 'earnings'>) => {
        if (editingAffiliate) {
            setAffiliates(prev => prev.map(aff => aff.id === editingAffiliate.id ? { ...editingAffiliate, ...data } : aff));
        } else {
            const newAffiliate: Affiliate = {
                ...data,
                id: `AFF-${String(affiliates.length + 1).padStart(3, '0')}`,
                conversions: 0,
                earnings: 0,
            };
            setAffiliates(prev => [newAffiliate, ...prev]);
        }
        setIsFormOpen(false);
        setEditingAffiliate(null);
    };

    const openForm = (affiliate: Affiliate | null = null) => {
        setEditingAffiliate(affiliate);
        setIsFormOpen(true);
    };

    const statusVariant = {
        active: 'default',
        paused: 'secondary',
        inactive: 'destructive',
    } as const;

  return (
    <div className="flex flex-col">
      <PageHeader title="Affiliate Management" />
      <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Affiliate Partners</CardTitle>
                    <CardDescription>Manage your affiliate programs and track performance.</CardDescription>
                </div>
                <Button onClick={() => openForm()}>Add New Affiliate</Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Partner Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Commission</TableHead>
                            <TableHead>Conversions</TableHead>
                            <TableHead>Total Earnings</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {affiliates.map((affiliate) => (
                            <TableRow key={affiliate.id}>
                                <TableCell className="font-medium">{affiliate.name}</TableCell>
                                <TableCell>
                                    <Badge variant={statusVariant[affiliate.status]} className="capitalize">{affiliate.status}</Badge>
                                </TableCell>
                                <TableCell>{affiliate.commissionRate}%</TableCell>
                                <TableCell>{affiliate.conversions}</TableCell>
                                <TableCell>₹{affiliate.earnings.toLocaleString()}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => openForm(affiliate)}>Edit</DropdownMenuItem>
                                            <DropdownMenuItem>View Performance</DropdownMenuItem>
                                            <DropdownMenuItem>Manage Campaigns</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{editingAffiliate ? 'Edit' : 'Add'} Affiliate Partner</DialogTitle>
                    <DialogDescription>
                        Fill in the details for the affiliate partner below.
                    </DialogDescription>
                </DialogHeader>
                <AffiliateForm
                    onSubmit={handleFormSubmit}
                    onCancel={() => { setIsFormOpen(false); setEditingAffiliate(null); }}
                    initialData={editingAffiliate}
                />
            </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
