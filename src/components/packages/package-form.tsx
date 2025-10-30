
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
import { PlusCircle, Trash2 } from "lucide-react";
import { Checkbox } from "../ui/checkbox";

const itineraryDaySchema = z.object({
    title: z.string().min(1, "Title is required."),
    description: z.string().min(1, "Description is required."),
    meals: z.array(z.string()).optional(),
    overnightCity: z.string().optional(),
});

const formSchema = z.object({
  // Basic Info
  tourTitle: z.string().min(2, "Tour title is required."),
  tourType: z.string({ required_error: "Tour type is required." }),
  durationDays: z.string().min(1, "Duration is required."),
  durationNights: z.string().optional(),
  shortDescription: z.string().min(10, "Short description is required."),
  highlights: z.string().optional(),
  
  // Itinerary
  itinerary: z.array(itineraryDaySchema).min(1, "At least one day's itinerary is required."),
  
  // Inclusions/Exclusions
  inclusions: z.array(z.object({ value: z.string() })).min(1, "At least one inclusion is required."),
  exclusions: z.array(z.object({ value: z.string() })).optional(),
  
  // Pricing
  basePricePerPerson: z.string().min(1, "Base price is required."),
  
  // Logistics
  startCity: z.string().min(2, "Start city is required."),
  endCity: z.string().min(2, "End city is required."),
  
  // Operator
  operatorName: z.string().min(2, "Operator name is required."),
  contactPhone: z.string().min(10, "A valid 10-digit phone number is required."),
  contactEmail: z.string().email("A valid email is required."),
});

type PackageFormValues = z.infer<typeof formSchema>;

interface PackageFormProps {
    onSubmit: (data: PackageFormValues) => void;
    onCancel: () => void;
}

const mealOptions = [
    { id: 'breakfast', label: 'Breakfast' },
    { id: 'lunch', label: 'Lunch' },
    { id: 'dinner', label: 'Dinner' },
];

export function PackageForm({ onSubmit, onCancel }: PackageFormProps) {
  const form = useForm<PackageFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        tourTitle: "",
        tourType: "multiDay",
        durationDays: "1",
        itinerary: [{ title: "", description: "", meals: [], overnightCity: "" }],
        inclusions: [{ value: "" }],
        exclusions: [],
        basePricePerPerson: "",
        startCity: "",
        endCity: "",
        operatorName: "",
        contactPhone: "",
        contactEmail: "",
    },
  });

  const { fields: itineraryFields, append: appendItinerary, remove: removeItinerary } = useFieldArray({
    control: form.control,
    name: "itinerary",
  });
  
  const { fields: inclusionFields, append: appendInclusion, remove: removeInclusion } = useFieldArray({
    control: form.control,
    name: "inclusions",
  });
  
  const { fields: exclusionFields, append: appendExclusion, remove: removeExclusion } = useFieldArray({
    control: form.control,
    name: "exclusions",
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <ScrollArea className="h-[70vh] pr-6">
            <div className="space-y-6">

                <h3 className="text-lg font-medium">Basic Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="tourTitle" render={({ field }) => (
                        <FormItem className="col-span-2"><FormLabel>Tour Title *</FormLabel><FormControl><Input placeholder="e.g., Majestic Rajasthan Tour" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="tourType" render={({ field }) => (
                        <FormItem><FormLabel>Tour Type *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                <SelectContent>
                                    <SelectItem value="oneDay">One Day</SelectItem>
                                    <SelectItem value="multiDay">Multi Day</SelectItem>
                                    <SelectItem value="custom">Customizable</SelectItem>
                                </SelectContent>
                            </Select>
                        <FormMessage /></FormItem>
                    )} />
                    <div className="flex gap-4">
                        <FormField control={form.control} name="durationDays" render={({ field }) => (
                            <FormItem className="flex-1"><FormLabel>Days *</FormLabel><FormControl><Input type="number" placeholder="e.g., 7" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="durationNights" render={({ field }) => (
                            <FormItem className="flex-1"><FormLabel>Nights</FormLabel><FormControl><Input type="number" placeholder="e.g., 6" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                     <FormField control={form.control} name="shortDescription" render={({ field }) => (
                        <FormItem className="col-span-2"><FormLabel>Short Description *</FormLabel><FormControl><Textarea placeholder="A brief, catchy description of the tour." {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="highlights" render={({ field }) => (
                        <FormItem className="col-span-2"><FormLabel>Highlights</FormLabel><FormControl><Input placeholder="e.g., Taj Mahal, Amber Fort, Houseboat" {...field} /></FormControl><FormDescription>Enter comma-separated highlights.</FormDescription><FormMessage /></FormItem>
                    )} />
                </div>
                
                <Separator className="my-6" />

                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-medium">Itinerary</h3>
                        <Button type="button" variant="outline" size="sm" onClick={() => appendItinerary({ title: "", description: "" })}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Day
                        </Button>
                    </div>
                     <div className="space-y-6">
                        {itineraryFields.map((field, index) => (
                            <div key={field.id} className="p-4 border rounded-md relative bg-muted/50">
                                <div className="flex justify-between items-center mb-2">
                                    <FormLabel>Day {index + 1}</FormLabel>
                                    {itineraryFields.length > 1 && (
                                    <Button type="button" variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeItinerary(index)}>
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                    )}
                                </div>
                                <div className="space-y-4">
                                     <FormField control={form.control} name={`itinerary.${index}.title`} render={({ field }) => (
                                        <FormItem><FormLabel>Title *</FormLabel><FormControl><Input {...field} placeholder="e.g., Arrival in Delhi & Transfer" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                     <FormField control={form.control} name={`itinerary.${index}.description`} render={({ field }) => (
                                        <FormItem><FormLabel>Description *</FormLabel><FormControl><Textarea {...field} placeholder="Describe the day's activities" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <div className="grid grid-cols-2 gap-4">
                                        <FormField control={form.control} name={`itinerary.${index}.overnightCity`} render={({ field }) => (
                                            <FormItem><FormLabel>Overnight Stay City</FormLabel><FormControl><Input {...field} placeholder="e.g., Jaipur" /></FormControl><FormMessage /></FormItem>
                                        )} />
                                        <FormField control={form.control} name={`itinerary.${index}.meals`} render={() => (
                                            <FormItem><FormLabel>Meals Included</FormLabel>
                                            <div className="flex gap-4 pt-2">
                                                {mealOptions.map(item => (<FormField key={item.id} control={form.control} name={`itinerary.${index}.meals`} render={({ field }) => (
                                                    <FormItem className="flex flex-row items-start space-x-2 space-y-0">
                                                    <FormControl><Checkbox checked={field.value?.includes(item.id)} onCheckedChange={checked => {
                                                        return checked ? field.onChange([...(field.value || []), item.id]) : field.onChange(field.value?.filter(v => v !== item.id))
                                                    }} /></FormControl>
                                                    <FormLabel className="text-sm font-normal">{item.label}</FormLabel>
                                                    </FormItem>
                                                )} />))}
                                            </div><FormMessage /></FormItem>
                                        )} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <Separator className="my-6" />

                <h3 className="text-lg font-medium">Inclusions & Exclusions</h3>
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                           <h4 className="font-semibold">Inclusions *</h4>
                            <Button type="button" variant="outline" size="sm" onClick={() => appendInclusion({ value: "" })}>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add
                            </Button>
                        </div>
                        <div className="space-y-2">
                             {inclusionFields.map((field, index) => (
                                 <div key={field.id} className="flex gap-2">
                                     <FormField control={form.control} name={`inclusions.${index}.value`} render={({ field }) => (
                                        <FormItem className="flex-1"><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <Button type="button" variant="ghost" size="icon" className="shrink-0" onClick={() => removeInclusion(index)}>
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                 </div>
                             ))}
                        </div>
                    </div>
                     <div>
                        <div className="flex items-center justify-between mb-4">
                           <h4 className="font-semibold">Exclusions</h4>
                            <Button type="button" variant="outline" size="sm" onClick={() => appendExclusion({ value: "" })}>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add
                            </Button>
                        </div>
                        <div className="space-y-2">
                             {exclusionFields.map((field, index) => (
                                 <div key={field.id} className="flex gap-2">
                                     <FormField control={form.control} name={`exclusions.${index}.value`} render={({ field }) => (
                                        <FormItem className="flex-1"><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <Button type="button" variant="ghost" size="icon" className="shrink-0" onClick={() => removeExclusion(index)}>
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                 </div>
                             ))}
                        </div>
                    </div>
                </div>

                <Separator className="my-6" />
                
                <h3 className="text-lg font-medium">Pricing & Logistics</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <FormField control={form.control} name="basePricePerPerson" render={({ field }) => (
                        <FormItem><FormLabel>Base Price / Person (INR) *</FormLabel><FormControl><Input type="number" placeholder="e.g., 25000" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="startCity" render={({ field }) => (
                        <FormItem><FormLabel>Start City *</FormLabel><FormControl><Input placeholder="e.g., Delhi" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="endCity" render={({ field }) => (
                        <FormItem><FormLabel>End City *</FormLabel><FormControl><Input placeholder="e.g., Jaipur" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
                
                <Separator className="my-6" />

                <h3 className="text-lg font-medium">Operator Details</h3>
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
                </div>

            </div>
        </ScrollArea>
        <div className="flex justify-end gap-2 pt-8">
            <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
            <Button type="submit">Save Package</Button>
        </div>
      </form>
    </Form>
  );
}
