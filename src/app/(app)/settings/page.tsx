import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Settings" />
      <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>App Configuration</CardTitle>
              <CardDescription>Manage global settings for your application.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid gap-2">
                    <Label htmlFor="support-email">Support Contact Email</Label>
                    <Input id="support-email" placeholder="support@example.com" defaultValue="contact@acme.inc" />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="maintenance-mode">Feature Flags</Label>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="maintenance-mode" />
                        <Label htmlFor="maintenance-mode">Enable Maintenance Mode</Label>
                    </div>
                     <div className="flex items-center space-x-2">
                        <Checkbox id="new-feature-beta" checked />
                        <Label htmlFor="new-feature-beta">Enable New Dashboard Beta</Label>
                    </div>
                </div>
              </form>
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
              <Button>Save</Button>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  );
}
