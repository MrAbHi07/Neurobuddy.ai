'use client';
import React, { useEffect } from 'react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignupPage() {
  const router = useRouter();

  useEffect(() => {
    if (localStorage.getItem('neurobuddy_auth')) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleSignup = () => {
    localStorage.setItem('neurobuddy_auth', 'true');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
        <div className="max-w-md w-full bg-card p-8 rounded-xl shadow-sm border border-border text-center">
          <h1 className="text-3xl font-bold mb-2">Create an Account</h1>
          <p className="text-muted-foreground mb-8">Sign up to access all cognitive features</p>
          <div className="space-y-4 text-left">
            <div>
               <label className="text-sm font-medium mb-1 block">Full Name</label>
               <input type="text" placeholder="John Doe" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mb-4" />
            </div>
            <div>
               <label className="text-sm font-medium mb-1 block">Email Address</label>
               <input type="email" placeholder="john@example.com" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mb-4" />
            </div>
            <div>
               <label className="text-sm font-medium mb-1 block">Password</label>
               <input type="password" placeholder="••••••••" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mb-6" />
            </div>
            <Button className="w-full" size="lg" onClick={handleSignup}>
              Sign Up
            </Button>
            <p className="text-sm mt-6 text-center text-muted-foreground">
              Already have an account? <Link href="/login" className="text-primary hover:underline font-medium">Log in here</Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
