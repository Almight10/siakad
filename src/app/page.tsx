'use client';

import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icons } from '@/components/icons';
import { GraduationCap, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (user && !loading) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  const handleSignIn = async () => {
    try {
      await signInWithGoogle();
      // On successful sign-in, the useEffect above will handle the redirect.
    } catch (error: any) {
      console.error('Explicit sign-in error caught:', error);
      toast({
        variant: 'destructive',
        title: 'Login Gagal',
        // Display the actual error message from Firebase
        description: error.message || 'Tidak dapat masuk dengan Google. Silakan coba lagi.',
      });
    }
  };

  if (loading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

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
            Sistem Informasi Mahasiswa Modern Anda
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <p className="text-center text-sm text-muted-foreground">
              Masuk untuk mengakses dasbor, mata kuliah, dan nilai Anda.
            </p>
            <Button className="w-full" size="lg" onClick={handleSignIn} disabled={loading}>
              {loading ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <Icons.google className="mr-2 h-5 w-5" />
              )}
              Masuk dengan Google
            </Button>
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            Dengan masuk, Anda menyetujui Ketentuan Layanan dan Kebijakan Privasi kami.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
