
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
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
import { Checkbox } from "../ui/checkbox";
import { PlusCircle, Trash2 } from "lucide-react";

const roomTypeSchema = z.object({
    roomName: z.string().min(1, "Room name is required."),
    occupancy: z.coerce.number().min(1, "Occupancy must be at least 1."),
    bedType: z.string().min(1, "Bed type is required."),
    basePricePerNight: z.coerce.number().min(0, "Price must be non-negative."),
    availableRooms: z.coerce.number().min(0, "Available rooms must be non-negative."),
    amenities: z.array(z.string()).optional(),
    refundable: z.string().min(1, "Refundable status is required."),
});

const formSchema = z.object({
  hotelName: z.string().min(2, "Hotel name must be at least 2 characters."),
  starRating: z.string().min(1, "Star rating is required."),
  description: z.string().optional(),
  country: z.string().min(2, "Country is required."),
  state: z.string().min(2, "State is required."),
  city: z.string().min(2, "City is required."),
  addressLine: z.string().min(5, "Address is required."),
  pinCode: z.string().length(6, "PIN code must be 6 digits."),
  propertyAmenities: z.array(z.string()).optional(),
  checkInTime: z.string().min(1, "Check-in time is required."),
  checkOutTime: z.string().min(1, "Check-out time is required."),
  contactName: z.string().min(2, "Contact name is required."),
  contactPhone: z.string().min(10, "Phone must be at least 10 digits."),
  contactEmail: z.string().email("Invalid email address."),
  cancellationPolicy: z.string().optional(),
  houseRules: z.string().optional(),
  roomTypes: z.array(roomTypeSchema).min(1, "At least one room type is required."),
});

type HotelFormValues = z.infer<typeof formSchema>;

interface HotelFormProps {
    onSubmit: (data: HotelFormValues) => void;
    onCancel: () => void;
}

const propertyAmenitiesList = [
    { id: 'wifi', label: 'Free Wi-Fi' },
    { id: 'parking', label: 'Parking' },
    { id: 'pool', label: 'Swimming Pool' },
    { id: 'spa', label: 'Spa' },
    { id: 'gym', label: 'Gym' },
    { id: 'restaurant', label: 'Restaurant' },
];

const roomAmenitiesList = [
    { id: 'ac', label: 'Air Conditioning' },
    { id: 'tv', label: 'TV' },
    { id: 'wifi', label: 'Wi-Fi' },
    { id: 'minibar', label: 'Minibar' },
];

export function HotelForm({ onSubmit, onCancel }: HotelFormProps) {
  const form = useForm<HotelFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hotelName: "",
      starRating: "3",
      country: "India",
      state: "",
      city: "",
      addressLine: "",
      pinCode: "",
      checkInTime: "14:00",
      checkOutTime: "11:00",
      contactName: "",
      contactPhone: "",
      contactEmail: "",
      roomTypes: [{
          roomName: "Deluxe Room",
          occupancy: 2,
          bedType: "queen",
          basePricePerNight: 5000,
          availableRooms: 10,
          amenities: ["ac", "tv"],
          refundable: "yes",
      }],
      propertyAmenities: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "roomTypes",
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <ScrollArea className="h-[70vh] pr-6">
            <div className="space-y-6">

                {/* Basic Info */}
                <h3 className="text-lg font-medium">Basic Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="hotelName" render={({ field }) => (
                        <FormItem><FormLabel>Hotel Name *</FormLabel><FormControl><Input placeholder="e.g., The Grand Palace" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="starRating" render={({ field }) => (
                        <FormItem><FormLabel>Star Rating *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Select star rating" /></SelectTrigger></FormControl>
                                <SelectContent>
                                    {[1, 2, 3, 4, 5].map(s => <SelectItem key={s} value={String(s)}>{s} Star{s > 1 ? 's' : ''}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        <FormMessage /></FormItem>
                    )} />
                </div>
                <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea placeholder="Brief description of the property" {...field} /></FormControl><FormMessage /></FormItem>
                )} />

                <Separator className="my-6" />

                {/* Location */}
                <h3 className="text-lg font-medium">Location</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="country" render={({ field }) => (
                        <FormItem><FormLabel>Country *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="state" render={({ field }) => (
                        <FormItem><FormLabel>State *</FormLabel><FormControl><Input placeholder="e.g., California" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="city" render={({ field }) => (
                        <FormItem><FormLabel>City *</FormLabel><FormControl><Input placeholder="e.g., Los Angeles" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="pinCode" render={({ field }) => (
                        <FormItem><FormLabel>PIN Code *</FormLabel><FormControl><Input placeholder="e.g., 90001" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
                 <FormField control={form.control} name="addressLine" render={({ field }) => (
                    <FormItem><FormLabel>Address *</FormLabel><FormControl><Textarea placeholder="Street, area, landmark" {...field} /></FormControl><FormMessage /></FormItem>
                )} />

                <Separator className="my-6" />
                
                {/* Rooms & Pricing */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-medium">Room Types</h3>
                        <Button type="button" variant="outline" size="sm" onClick={() => append({ roomName: '', occupancy: 2, bedType: '', basePricePerNight: 0, availableRooms: 0, amenities: [], refundable: 'yes' })}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Room
                        </Button>
                    </div>
                     <div className="space-y-6">
                        {fields.map((field, index) => (
                            <div key={field.id} className="p-4 border rounded-md relative">
                                <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6" onClick={() => remove(index)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                     <FormField control={form.control} name={`roomTypes.${index}.roomName`} render={({ field }) => (
                                        <FormItem><FormLabel>Room Name *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                     <FormField control={form.control} name={`roomTypes.${index}.occupancy`} render={({ field }) => (
                                        <FormItem><FormLabel>Max Occupancy *</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                     <FormField control={form.control} name={`roomTypes.${index}.bedType`} render={({ field }) => (
                                        <FormItem><FormLabel>Bed Type *</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                                <SelectContent><SelectItem value="single">Single</SelectItem><SelectItem value="double">Double</SelectItem><SelectItem value="queen">Queen</SelectItem><SelectItem value="king">King</SelectItem></SelectContent>
                                            </Select><FormMessage /></FormItem>
                                    )} />
                                     <FormField control={form.control} name={`roomTypes.${index}.basePricePerNight`} render={({ field }) => (
                                        <FormItem><FormLabel>Price/Night (INR) *</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                     <FormField control={form.control} name={`roomTypes.${index}.availableRooms`} render={({ field }) => (
                                        <FormItem><FormLabel>Available Rooms *</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                     <FormField control={form.control} name={`roomTypes.${index}.refundable`} render={({ field }) => (
                                        <FormItem><FormLabel>Refundable *</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                            <SelectContent><SelectItem value="yes">Yes</SelectItem><SelectItem value="no">No</SelectItem></SelectContent></Select><FormMessage /></FormItem>
                                    )} />
                                </div>
                                 <FormField control={form.control} name={`roomTypes.${index}.amenities`} render={() => (
                                    <FormItem className="mt-4"><FormLabel>Room Amenities</FormLabel>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2">
                                        {roomAmenitiesList.map(item => (<FormField key={item.id} control={form.control} name={`roomTypes.${index}.amenities`} render={({ field }) => (
                                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                            <FormControl><Checkbox checked={field.value?.includes(item.id)} onCheckedChange={checked => {
                                                return checked ? field.onChange([...(field.value || []), item.id]) : field.onChange(field.value?.filter(v => v !== item.id))
                                            }} /></FormControl>
                                            <FormLabel className="text-sm font-normal">{item.label}</FormLabel>
                                            </FormItem>
                                        ))} />))}
                                    </div><FormMessage /></FormItem>
                                )} />
                            </div>
                        ))}
                    </div>
                </div>

                <Separator className="my-6" />

                 {/* Property Amenities */}
                <FormField control={form.control} name="propertyAmenities" render={() => (
                    <FormItem><h3 className="text-lg font-medium mb-4">Property Amenities</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                            {propertyAmenitiesList.map(item => (<FormField key={item.id} control={form.control} name="propertyAmenities" render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl><Checkbox checked={field.value?.includes(item.id)} onCheckedChange={checked => {
                                    return checked ? field.onChange([...field.value || [], item.id]) : field.onChange(field.value?.filter(v => v !== item.id))
                                }} /></FormControl>
                                <FormLabel className="text-sm font-normal">{item.label}</FormLabel>
                                </FormItem>
                            ))} />))}
                        </div><FormMessage /></FormItem>
                )} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <FormField control={form.control} name="checkInTime" render={({ field }) => (
                        <FormItem><FormLabel>Check-in Time *</FormLabel><FormControl><Input type="time" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="checkOutTime" render={({ field }) => (
                        <FormItem><FormLabel>Check-out Time *</FormLabel><FormControl><Input type="time" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
                
                <Separator className="my-6" />

                {/* Media */}
                <h3 className="text-lg font-medium">Media</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormItem><FormLabel>Cover Image *</FormLabel><FormControl><Input type="file" /></FormControl></FormItem>
                    <FormItem><FormLabel>Gallery Images (max 20)</FormLabel><FormControl><Input type="file" multiple /></FormControl></FormItem>
                </div>

                <Separator className="my-6" />

                {/* Policies */}
                <h3 className="text-lg font-medium">Policies</h3>
                <FormField control={form.control} name="cancellationPolicy" render={({ field }) => (
                    <FormItem><FormLabel>Cancellation Policy</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="houseRules" render={({ field }) => (
                    <FormItem><FormLabel>House Rules</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                )} />

                <Separator className="my-6" />
                
                {/* Contact */}
                <h3 className="text-lg font-medium">Contact Details</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="contactName" render={({ field }) => (
                        <FormItem><FormLabel>Contact Person *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="contactPhone" render={({ field }) => (
                        <FormItem><FormLabel>Phone *</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
                 <FormField control={form.control} name="contactEmail" render={({ field }) => (
                    <FormItem><FormLabel>Email *</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                )} />

            </div>
        </ScrollArea>
        <div className="flex justify-end gap-2 pt-8">
            <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            <Button type="submit">Save Hotel</Button>
        </div>
      </form>
    </Form>
  );
}

