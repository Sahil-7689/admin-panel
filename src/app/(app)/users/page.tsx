import { PageHeader } from "@/components/page-header";
import { mockUsers } from "@/lib/data";
import { User } from "@/types";
import { UserColumns } from "./columns";
import { DataTable } from "./data-table";

// This is now a Server Component
export default async function UsersPage() {
  // In a real app, you would fetch data from your API or database here
  // For now, we'll continue to use the mock data as before.
  const data: User[] = mockUsers;

  return (
    <div className="flex flex-col">
      <PageHeader title="User Management" />
      <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        {/* The DataTable is a client component that receives data as a prop */}
        <DataTable columns={UserColumns} data={data} />
      </main>
    </div>
  );
}
