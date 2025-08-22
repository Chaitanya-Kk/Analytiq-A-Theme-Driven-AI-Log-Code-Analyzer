
"use client";

import React from 'react';
import { getAuth, signInWithPopup } from 'firebase/auth';
import { googleProvider } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Bot } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';

export function AuthPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const auth = getAuth();

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      router.push('/analytiq');
    } catch (error) {
      console.error("Authentication failed:", error);
    }
  };

  if (loading) {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <Bot className="h-12 w-12 animate-spin text-primary" />
        </div>
    )
  }

  if (user) {
    router.push('/analytiq');
    return null;
  }

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center space-y-6">
        <div className="p-4 bg-primary/10 rounded-full">
            <Bot className="h-16 w-16 text-primary" />
        </div>
        <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Welcome to Analytiq</h1>
            <p className="text-lg text-muted-foreground mt-2">Your AI-powered Log & Code Analyzer</p>
        </div>
        <Button onClick={handleSignIn} size="lg">
            Sign In with Google
        </Button>
      </div>
    </div>
  );
}
