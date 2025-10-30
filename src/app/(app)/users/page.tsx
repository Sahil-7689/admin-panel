import { PageHeader } from "@/components/page-header";
import { mockUsers } from "@/lib/data";
import { User } from "@/types";
import { UserColumns } from "./columns";
import { DataTable } from "./data-table";

async function getUsers(): Promise<User[]> {
  // In a real app, you would fetch data from your API
  return mockUsers;
}

export default async function UsersPage() {
  const data = await getUsers();

  return (
    <div className="flex flex-col">
      <PageHeader title="User Management" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <DataTable columns={UserColumns} data={data} />
      </main>
    </div>
  );
}
