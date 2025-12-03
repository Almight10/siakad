import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Icons } from "@/components/icons";
import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <GraduationCap className="h-8 w-8" />
          </div>
          <CardTitle className="text-3xl font-bold text-primary">
            ScholarLink
          </CardTitle>
          <CardDescription className="text-muted-foreground pt-2">
            Your Modern Student Information System
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <p className="text-center text-sm text-muted-foreground">
              Sign in to access your dashboard, courses, and grades.
            </p>
            <Link href="/dashboard" className="block w-full">
              <Button className="w-full" size="lg">
                <Icons.google className="mr-2 h-5 w-5" />
                Sign in with Google
              </Button>
            </Link>
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
