"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeToggle } from "@/components/theme-toggle";

// Dynamic imports to prevent SSR issues with Bitcoin Connect
const NWCConnectForm = dynamic(
  () =>
    import("@/components/nwc-connect-form").then((mod) => ({
      default: mod.NWCConnectForm,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="p-4 text-sm text-muted-foreground">Loading...</div>
    ),
  }
);

const NWCCommandTester = dynamic(
  () =>
    import("@/components/nwc-command-tester").then((mod) => ({
      default: mod.NWCCommandTester,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="p-4 text-sm text-muted-foreground">Loading...</div>
    ),
  }
);

const ZapInterface = dynamic(
  () =>
    import("@/components/zap-interface").then((mod) => ({
      default: mod.ZapInterface,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="p-4 text-sm text-muted-foreground">Loading...</div>
    ),
  }
);

export default function Page() {
  return (
    <main className="min-h-[100svh] p-6">
      <div className="w-full max-w-[1800px] mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-balance">NWC Playground</h1>
            <p className="text-muted-foreground text-pretty text-lg">
              Connect and test Nostr Wallet Connect (NWC) commands.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <Tabs defaultValue="connect" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="connect">Wallet Info</TabsTrigger>
            <TabsTrigger value="commands">Test Commands</TabsTrigger>
            <TabsTrigger value="zap">⚡ Zap Me</TabsTrigger>
          </TabsList>

          <TabsContent value="connect" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Connect NWC Wallet</CardTitle>
                <CardDescription>
                  Connect your wallet and view connection details.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <NWCConnectForm />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="commands" className="space-y-4">
            <NWCCommandTester />
          </TabsContent>

          <TabsContent value="zap" className="space-y-4">
            <ZapInterface />
          </TabsContent>
        </Tabs>

        <Separator />
        <footer className="text-sm text-muted-foreground text-center">
          Bitcoin Lightning themed • Works in light and dark mode
        </footer>
      </div>
    </main>
  );
}
