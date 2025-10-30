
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
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { HotelData } from "@/types";

const formSchema = z.object({
  name: z.string().min(3, "Hotel name must be at least 3 characters."),
  city: z.string().min(2, "City is required."),
  address: z.string().min(10, "Address is required."),
  description: z.string().min(20, "Description must be at least 20 characters."),
  rating: z.coerce.number().min(1).max(5),
  pricePerNight: z.coerce.number().min(1, "Price must be a positive number."),
  imageUrl: z.string().url("Please enter a valid image URL."),
  imageHint: z.string().min(2, "Image hint is required for AI."),
  partnerId: z.string().min(1, "Partner ID is required."),
});

type HotelFormValues = z.infer<typeof formSchema>;

interface HotelFormProps {
    onSubmit: (data: any) => void;
    onCancel: () => void;
    initialData?: HotelData | null;
}

export function HotelForm({ onSubmit, onCancel, initialData }: HotelFormProps) {
  const form = useForm<HotelFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData ? {
        ...initialData,
        rating: initialData.rating || 0,
        pricePerNight: initialData.pricePerNight || 0,
    } : {
      name: "",
      city: "",
      address: "",
      description: "",
      rating: 4,
      pricePerNight: 100,
      imageUrl: "https://picsum.photos/seed/1/600/400",
      imageHint: "hotel exterior",
      partnerId: "partner-123",
    },
  });
  
  function handleFormSubmit(data: HotelFormValues) {
    if (initialData) {
        // If editing, pass the full hotel object with updated values
        onSubmit({ ...initialData, ...data });
    } else {
        // If creating, pass just the form data
        onSubmit(data);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
        <ScrollArea className="h-[60vh] pr-6">
            <div className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel>Hotel Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="city" render={({ field }) => (
                        <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="partnerId" render={({ field }) => (
                        <FormItem><FormLabel>Partner ID</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
                <FormField control={form.control} name="address" render={({ field }) => (
                    <FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea rows={4} {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="pricePerNight" render={({ field }) => (
                        <FormItem><FormLabel>Price per Night ($)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="rating" render={({ field }) => (
                        <FormItem><FormLabel>Rating (1-5)</FormLabel><FormControl><Input type="number" step="0.1" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
                 <FormField control={form.control} name="imageUrl" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Image URL</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormDescription>Use a service like picsum.photos for placeholders.</FormDescription>
                        <FormMessage />
                    </FormItem>
                )} />
                 <FormField control={form.control} name="imageHint" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Image AI Hint</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormDescription>One or two words for AI image search (e.g., "luxury hotel").</FormDescription>
                        <FormMessage />
                    </FormItem>
                )} />
            </div>
        </ScrollArea>
        <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            <Button type="submit">Save Hotel</Button>
        </div>
      </form>
    </Form>
  );
}
