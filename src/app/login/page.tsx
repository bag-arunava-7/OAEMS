"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AppLogo } from "@/components/app-logo";
import { useAppContext } from "@/contexts/app-provider";

export default function LoginPage() {
  const { login } = useAppContext();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
            <AppLogo className="mx-auto h-8" />
            <h1 className="text-2xl font-semibold tracking-tight">
                Sign in to StaffHub
            </h1>
            <p className="text-sm text-muted-foreground">
                Click the button below to sign in.
            </p>
        </div>
        
        <Button onClick={login} variant="default" className="w-full">
            Log In
        </Button>
      </div>
    </main>
  );
}
