
'use client';

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useAuth, useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { FormEvent, useState, useEffect } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const loginBg = PlaceHolderImages.find(p => p.id === 'login-background');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCreatingUser, setIsCreatingUser] = useState(false);

  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  
  useEffect(() => {
    if (!isUserLoading && user) {
        router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // On successful login, the useEffect will handle the redirect.
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message || "An unexpected error occurred. Have you created the admin user?",
      });
      setIsLoading(false);
    }
  };

  const handleCreateUserAndLogin = async () => {
    setIsCreatingUser(true);
    try {
      await createUserWithEmailAndPassword(auth, "admin@example.com", "password123");
      toast({
        title: "Admin User Created & Logged In",
        description: "You have been successfully logged in.",
      });
      // The onAuthStateChanged listener will now pick up the new user
      // and the useEffect will redirect to the dashboard.
    } catch (error: any) {
        if (error.code === 'auth/email-already-in-use') {
            toast({
                title: "User Already Exists",
                description: "This user account already exists. Please try logging in.",
            });
        } else if (error.code === 'auth/network-request-failed') {
            toast({
                variant: "destructive",
                title: "Network Error",
                description: "Could not connect to Firebase. Please check your internet connection.",
            });
        }
        else {
            toast({
                variant: "destructive",
                title: "Creation Failed",
                description: error.message || "Could not create admin user.",
            });
        }
    } finally {
      setIsCreatingUser(false);
    }
  };


  const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" {...props}>
      <path
        fill="currentColor"
        d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.62 1.62-4.55 1.62-3.87 0-7-3.13-7-7s3.13-7 7-7c1.73 0 3.26.68 4.35 1.62l2.45-2.45C17.72 1.25 15.3 0 12.48 0 5.88 0 .02 5.88.02 12.48s5.86 12.48 12.46 12.48c3.34 0 6.08-1.1 8.1-3.18 2.05-2.05 2.72-5.06 2.72-8.25 0-.6-.05-1.18-.15-1.72z"
      ></path>
    </svg>
  );

  if (isUserLoading || user) {
     return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full h-screen lg:grid lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold font-headline">Login</h1>
            <p className="text-balance text-muted-foreground">
              Enter your email below to login to your account
            </p>
          </div>
          <Card>
            <form onSubmit={handleLogin}>
              <CardHeader>
                <CardTitle className="text-2xl">Admin Access</CardTitle>
                <CardDescription>
                  Use your administrative credentials to sign in.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center">
                      <Label htmlFor="password">Password</Label>
                      <Link
                        href="#"
                        className="ml-auto inline-block text-sm underline"
                      >
                        Forgot your password?
                      </Link>
                    </div>
                    <Input 
                      id="password" 
                      type="password" 
                      required 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading || isCreatingUser}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Login
                  </Button>
                  <Button variant="outline" className="w-full" disabled={isLoading || isCreatingUser}>
                    <GoogleIcon className="mr-2 h-4 w-4" />
                    Login with Google
                  </Button>
                  <div className="mt-4 text-center text-sm">
                    First time?{" "}
                    <Button 
                        variant="link" 
                        type="button" 
                        onClick={handleCreateUserAndLogin} 
                        disabled={isCreatingUser || isLoading}
                        className="p-0 h-auto underline"
                    >
                        {isCreatingUser && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Create Admin User
                    </Button>
                  </div>
                </div>
              </CardContent>
            </form>
          </Card>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        {loginBg && (
            <Image
                src={loginBg.imageUrl}
                alt="Login background"
                fill
                style={{objectFit:"cover"}}
                data-ai-hint={loginBg.imageHint}
                className="opacity-50"
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent to-40%"></div>
        <div className="absolute bottom-10 left-10 text-white">
            <h2 className="font-headline text-4xl font-bold">Firebase Admin Dashboard</h2>
            <p className="text-lg mt-2">Your central hub for managing your application.</p>
        </div>
      </div>
    </div>
  );
}
