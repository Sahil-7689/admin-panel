
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "../ui/scroll-area";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email(),
  phone: z.string().min(10, "Phone number must be at least 10 digits."),
  businessName: z.string().min(2, "Business name is required."),
  businessType: z.string({ required_error: "Please select a business type." }),
  streetAddress: z.string().min(5, "Street address is required."),
  city: z.string().min(2, "City is required."),
  pincode: z.string().length(6, "Pincode must be 6 digits."),
  state: z.string({ required_error: "Please select a state." }),
  gstNumber: z.string().optional(),
  businessId: z.string().optional(),
  idProofType: z.string().optional(),
  businessDescription: z.string().min(20, "Description must be at least 20 characters."),
});

type KycFormValues = z.infer<typeof formSchema>;

interface KycFormProps {
    onSubmit: (data: KycFormValues) => void;
    onCancel: () => void;
}

export function KycForm({ onSubmit, onCancel }: KycFormProps) {
  const form = useForm<KycFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "partner@example.com",
      phone: "",
      businessName: "",
      streetAddress: "",
      city: "",
      pincode: "",
      gstNumber: "",
      businessId: "",
      businessDescription: "",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <ScrollArea className="h-[70vh] pr-6">
            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-medium">Basic Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <FormField control={form.control} name="fullName" render={({ field }) => (
                            <FormItem><FormLabel>Full Name *</FormLabel><FormControl><Input placeholder="Full Name" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem><FormLabel>Email *</FormLabel><FormControl><Input placeholder="Email" {...field} disabled /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="phone" render={({ field }) => (
                            <FormItem><FormLabel>Phone Number *</FormLabel><FormControl><Input placeholder="Phone Number" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="businessName" render={({ field }) => (
                             <FormItem><FormLabel>Business Name *</FormLabel><FormControl><Input placeholder="Business Name" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                         <FormField control={form.control} name="businessType" render={({ field }) => (
                            <FormItem><FormLabel>Business Type *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Select business type" /></SelectTrigger></FormControl>
                                <SelectContent><SelectItem value="Hotel">Hotel</SelectItem><SelectItem value="Vehicle Rental">Vehicle Rental</SelectItem><SelectItem value="Tour Package">Tour Package</SelectItem></SelectContent>
                                </Select>
                            <FormMessage />
                            </FormItem>
                         )} />
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-medium">Address Details</h3>
                     <div className="space-y-4 mt-4">
                        <FormField control={form.control} name="streetAddress" render={({ field }) => (
                            <FormItem><FormLabel>Street Address *</FormLabel><FormControl><Textarea placeholder="Street Address" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField control={form.control} name="city" render={({ field }) => (
                                <FormItem><FormLabel>City *</FormLabel><FormControl><Input placeholder="City" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="pincode" render={({ field }) => (
                                <FormItem><FormLabel>Pincode *</FormLabel><FormControl><Input placeholder="Pincode" type="number" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                        </div>
                        <FormField control={form.control} name="state" render={({ field }) => (
                            <FormItem><FormLabel>State *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select a state" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="California">California</SelectItem>
                                        <SelectItem value="Texas">Texas</SelectItem>
                                        <SelectItem value="Florida">Florida</SelectItem>
                                        <SelectItem value="New York">New York</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-medium">Business Verification</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <FormField control={form.control} name="gstNumber" render={({ field }) => (
                            <FormItem><FormLabel>GST Number</FormLabel><FormControl><Input placeholder="GST Number" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="businessId" render={({ field }) => (
                            <FormItem><FormLabel>Business ID</FormLabel><FormControl><Input placeholder="Business ID" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="idProofType" render={({ field }) => (
                            <FormItem><FormLabel>ID Proof Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select ID proof" /></SelectTrigger></FormControl>
                                    <SelectContent><SelectItem value="aadhaar">Aadhaar Card</SelectItem><SelectItem value="pan">PAN Card</SelectItem><SelectItem value="passport">Passport</SelectItem></SelectContent>
                                </Select>
                            <FormMessage />
                            </FormItem>
                        )} />
                        <FormItem>
                            <FormLabel>Upload ID Proof *</FormLabel>
                            <FormControl><Input type="file" /></FormControl>
                        </FormItem>
                        <FormItem>
                            <FormLabel>Upload Profile Photo</FormLabel>
                            <FormControl><Input type="file" /></FormControl>
                        </FormItem>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-medium">Bank Details (Optional)</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <FormItem><FormLabel>Account Holder Name</FormLabel><FormControl><Input placeholder="Account Holder Name" /></FormControl></FormItem>
                        <FormItem><FormLabel>Bank Name</FormLabel><FormControl><Input placeholder="Bank Name" /></FormControl></FormItem>
                        <FormItem><FormLabel>Account Number</FormLabel><FormControl><Input placeholder="Account Number" type="number" /></FormControl></FormItem>
                        <FormItem><FormLabel>IFSC Code</FormLabel><FormControl><Input placeholder="IFSC Code" /></FormControl></FormItem>
                    </div>
                </div>
                
                <div>
                    <h3 className="text-lg font-medium">About Business</h3>
                    <FormField control={form.control} name="businessDescription" render={({ field }) => (
                        <FormItem className="mt-4"><FormLabel>Describe your business (min 20 characters) *</FormLabel><FormControl><Textarea placeholder="Business Description" rows={4} {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
            </div>
        </ScrollArea>
        <div className="flex justify-end gap-2 pt-8">
            <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            <Button type="submit">Submit for Verification</Button>
        </div>
      </form>
    </Form>
  );
}
