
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
import type { Affiliate } from "@/types";

const formSchema = z.object({
  name: z.string().min(2, "Partner name is required."),
  trackingLink: z.string().url("Please enter a valid URL."),
  commissionRate: z.coerce.number().min(0, "Commission rate must be positive.").max(100, "Cannot exceed 100%."),
  status: z.enum(["active", "paused", "inactive"]),
});

type AffiliateFormValues = z.infer<typeof formSchema>;

interface AffiliateFormProps {
    onSubmit: (data: AffiliateFormValues) => void;
    onCancel: () => void;
    initialData?: Affiliate | null;
}

export function AffiliateForm({ onSubmit, onCancel, initialData }: AffiliateFormProps) {
  const form = useForm<AffiliateFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || {
      name: "",
      trackingLink: "",
      commissionRate: 5,
      status: "active",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Partner Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., CashKaro" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="trackingLink"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tracking Link</FormLabel>
              <FormControl>
                <Input placeholder="https://partner.com/?ref=..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="commissionRate"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Commission Rate (%)</FormLabel>
                <FormControl>
                    <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Status</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">Save Partner</Button>
        </div>
      </form>
    </Form>
  );
}
