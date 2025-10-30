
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
import { Separator } from "../ui/separator";

const formSchema = z.object({
  // Basic Info
  vehicleType: z.string({ required_error: "Vehicle type is required." }),
  make: z.string().min(2, "Make is required."),
  model: z.string().min(1, "Model is required."),
  variant: z.string().optional(),
  year: z.string().length(4, "Enter a valid 4-digit year."),
  transmission: z.string({ required_error: "Transmission is required." }),
  fuelType: z.string({ required_error: "Fuel type is required." }),
  seatingCapacity: z.string().min(1, "Seating capacity is required."),
  airConditioner: z.string({ required_error: "AC information is required." }),
  
  // Pricing
  baseFarePerKm: z.string().min(1, "Base fare per km is required."),
  baseFarePerHour: z.string().optional(),
  driverAllowancePerDay: z.string().optional(),
  nightHaltCharges: z.string().optional(),
  minKmsPerDay: z.string().optional(),
  tollParkingExtra: z.string({ required_error: "Toll/Parking info is required." }),
  
  // Availability
  operatingCities: z.string().min(3, "At least one city is required."),
  
  // Policies
  cancellationPolicy: z.string().optional(),
  terms: z.string().optional(),
  
  // Operator
  operatorName: z.string().min(2, "Operator name is required."),
  contactPhone: z.string().min(10, "A valid 10-digit phone number is required."),
  contactEmail: z.string().email("A valid email is required."),
  gstNumber: z.string().optional(),
});

type VehicleFormValues = z.infer<typeof formSchema>;

interface VehicleFormProps {
    onSubmit: (data: VehicleFormValues) => void;
    onCancel: () => void;
}

export function VehicleForm({ onSubmit, onCancel }: VehicleFormProps) {
  const form = useForm<VehicleFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        vehicleType: 'suv',
        make: '',
        model: '',
        year: String(new Date().getFullYear()),
        transmission: 'manual',
        fuelType: 'diesel',
        airConditioner: 'yes',
        tollParkingExtra: 'yes',
        operatingCities: '',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <ScrollArea className="h-[70vh] pr-6">
            <div className="space-y-6">

                {/* Basic Info */}
                <h3 className="text-lg font-medium">Basic Information</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <FormField control={form.control} name="vehicleType" render={({ field }) => (
                        <FormItem><FormLabel>Vehicle Type *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="hatchback">Hatchback</SelectItem>
                                    <SelectItem value="sedan">Sedan</SelectItem>
                                    <SelectItem value="suv">SUV</SelectItem>
                                    <SelectItem value="muv">MUV</SelectItem>
                                    <SelectItem value="tempo">Tempo Traveller</SelectItem>
                                    <SelectItem value="bus">Bus</SelectItem>
                                    <SelectItem value="bike">Bike</SelectItem>
                                </SelectContent>
                            </Select>
                        <FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="make" render={({ field }) => (
                        <FormItem><FormLabel>Make *</FormLabel><FormControl><Input placeholder="e.g., Toyota" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="model" render={({ field }) => (
                        <FormItem><FormLabel>Model *</FormLabel><FormControl><Input placeholder="e.g., Innova" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="variant" render={({ field }) => (
                        <FormItem><FormLabel>Variant</FormLabel><FormControl><Input placeholder="e.g., VX" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="year" render={({ field }) => (
                        <FormItem><FormLabel>Year *</FormLabel><FormControl><Input type="number" placeholder="e.g., 2023" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="transmission" render={({ field }) => (
                        <FormItem><FormLabel>Transmission *</FormLabel>
                             <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="manual">Manual</SelectItem>
                                    <SelectItem value="automatic">Automatic</SelectItem>
                                </SelectContent>
                            </Select>
                        <FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="fuelType" render={({ field }) => (
                        <FormItem><FormLabel>Fuel Type *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="petrol">Petrol</SelectItem>
                                    <SelectItem value="diesel">Diesel</SelectItem>
                                    <SelectItem value="cng">CNG</SelectItem>
                                    <SelectItem value="electric">Electric</SelectItem>
                                    <SelectItem value="hybrid">Hybrid</SelectItem>
                                </SelectContent>
                            </Select>
                        <FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="seatingCapacity" render={({ field }) => (
                        <FormItem><FormLabel>Seating Capacity *</FormLabel><FormControl><Input type="number" placeholder="e.g., 7" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="airConditioner" render={({ field }) => (
                        <FormItem><FormLabel>Air Conditioner *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                <SelectContent><SelectItem value="yes">Yes</SelectItem><SelectItem value="no">No</SelectItem></SelectContent>
                            </Select>
                        <FormMessage /></FormItem>
                    )} />
                </div>
                
                <Separator className="my-6" />

                {/* Pricing */}
                <h3 className="text-lg font-medium">Pricing</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                     <FormField control={form.control} name="baseFarePerKm" render={({ field }) => (
                        <FormItem><FormLabel>Base Fare / Km (INR) *</FormLabel><FormControl><Input type="number" placeholder="e.g., 18" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="baseFarePerHour" render={({ field }) => (
                        <FormItem><FormLabel>Base Fare / Hour</FormLabel><FormControl><Input type="number" placeholder="e.g., 200" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="driverAllowancePerDay" render={({ field }) => (
                        <FormItem><FormLabel>Driver Allowance / Day</FormLabel><FormControl><Input type="number" placeholder="e.g., 300" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="nightHaltCharges" render={({ field }) => (
                        <FormItem><FormLabel>Night Halt Charges</FormLabel><FormControl><Input type="number" placeholder="e.g., 250" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="minKmsPerDay" render={({ field }) => (
                        <FormItem><FormLabel>Minimum KMs / Day</FormLabel><FormControl><Input type="number" placeholder="e.g., 250" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="tollParkingExtra" render={({ field }) => (
                        <FormItem><FormLabel>Toll/Parking Extra *</FormLabel>
                             <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                <SelectContent><SelectItem value="yes">Yes</SelectItem><SelectItem value="no">No (Included)</SelectItem></SelectContent>
                            </Select>
                        <FormMessage /></FormItem>
                    )} />
                </div>

                <Separator className="my-6" />
                
                {/* Availability */}
                <h3 className="text-lg font-medium">Availability</h3>
                 <FormField control={form.control} name="operatingCities" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Operating Cities *</FormLabel>
                        <FormControl><Input placeholder="e.g., Mumbai, Pune, Delhi" {...field} /></FormControl>
                        <FormDescription>Enter comma-separated city names.</FormDescription>
                        <FormMessage />
                    </FormItem>
                )} />

                <Separator className="my-6" />

                {/* Policies */}
                <h3 className="text-lg font-medium">Policies</h3>
                <div className="space-y-4">
                    <FormField control={form.control} name="cancellationPolicy" render={({ field }) => (
                        <FormItem><FormLabel>Cancellation Policy</FormLabel><FormControl><Textarea placeholder="Describe your cancellation policy..." {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="terms" render={({ field }) => (
                        <FormItem><FormLabel>Terms & Conditions</FormLabel><FormControl><Textarea placeholder="List any terms and conditions..." {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>

                <Separator className="my-6" />
                
                {/* Media */}
                <h3 className="text-lg font-medium">Media</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormItem><FormLabel>Cover Image *</FormLabel><FormControl><Input type="file" /></FormControl></FormItem>
                    <FormItem><FormLabel>Gallery Images (max 15)</FormLabel><FormControl><Input type="file" multiple /></FormControl></FormItem>
                </div>

                <Separator className="my-6" />

                {/* Operator Details */}
                <h3 className="text-lg font-medium">Owner/Operator Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="operatorName" render={({ field }) => (
                        <FormItem><FormLabel>Operator Name *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="contactPhone" render={({ field }) => (
                        <FormItem><FormLabel>Phone *</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="contactEmail" render={({ field }) => (
                        <FormItem className="col-span-full"><FormLabel>Email *</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="gstNumber" render={({ field }) => (
                        <FormItem><FormLabel>GST Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>

            </div>
        </ScrollArea>
        <div className="flex justify-end gap-2 pt-8">
            <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            <Button type="submit">Save Vehicle</Button>
        </div>
      </form>
    </Form>
  );
}


    