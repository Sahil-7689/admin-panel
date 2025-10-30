'use client';
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection } from 'firebase/firestore';
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

type AppConfig = {
    id: string;
    configKey: string;
    configValue: string;
    description: string;
}

export default function AppConfigsPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  // Only create the query if the user is logged in
  const appConfigsCollection = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'appConfigs');
  }, [firestore, user]);

  const { data: appConfigs, isLoading } = useCollection<AppConfig>(appConfigsCollection);

  return (
    <div className="flex flex-col">
      <PageHeader title="App Configuration" />
      <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Application Settings</CardTitle>
          <CardDescription>Manage application-wide configuration settings.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Key</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                    </TableCell>
                </TableRow>
              ) : appConfigs?.length ? (
                appConfigs.map((config) => (
                  <TableRow key={config.id}>
                    <TableCell className="font-mono text-sm">{config.configKey}</TableCell>
                    <TableCell>
                      <span className="font-mono text-sm bg-muted px-2 py-1 rounded-md">{config.configValue}</span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{config.description}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">Edit</Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        No configurations found.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="border-t pt-6">
            <Button>Add New Setting</Button>
        </CardFooter>
      </Card>
      </main>
    </div>
  );
}
