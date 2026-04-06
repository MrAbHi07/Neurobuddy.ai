'use client';
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function Navbar() {
  const [isAuth, setIsAuth] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsAuth(!!localStorage.getItem('neurobuddy_auth'));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('neurobuddy_auth');
    setIsAuth(false);
    router.push('/');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">N</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-primary">NeuroBuddy AI</span>
        </Link>
        <div className="flex items-center gap-4">
          {!isAuth ? (
            <>
              <Button variant="ghost" className="hidden sm:inline-flex" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button className="bg-primary hover:bg-primary/90 rounded-full px-6" asChild>
                <Link href="/signup">Get Started</Link>
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" className="hidden sm:inline-flex" onClick={handleLogout}>
                Logout
              </Button>
              <Button className="bg-primary hover:bg-primary/90 rounded-full px-6" asChild>
                <Link href="/dashboard">Dashboard</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
