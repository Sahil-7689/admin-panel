import { AppLayout } from "@/components/app-layout";
import AuthGuard from "@/components/auth-guard";
import { FirebaseClientProvider } from "@/firebase";

export default function AuthenticatedAppLayout({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      <AuthGuard>
        <AppLayout>{children}</AppLayout>
      </AuthGuard>
    </FirebaseClientProvider>
  );
}
