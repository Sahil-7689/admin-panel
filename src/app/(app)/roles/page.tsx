
import { PageHeader } from "@/components/page-header";

export default function RolesPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Roles & Permissions" />
      <main className="flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="text-center py-20 bg-card rounded-lg border border-dashed">
            <h2 className="text-xl font-semibold">Role Management</h2>
            <p className="text-muted-foreground mt-2">Create and assign user roles and permissions. Feature coming soon.</p>
        </div>
      </main>
    </div>
  );
}
