import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React from "react";
import PinnedItems from "./PinnedItems";
import RecentCollections from "./RecentCollections";
import RecentItems from "./RecentItems";
import Sidebar from "./Sidebar";
import StatsCards from "./StatsCards";

const DashboardPage = () => {
  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />
      <main className="flex-1 p-6 overflow-y-auto">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <Input type="search" placeholder="Search..." className="w-64" />
            <Button>New Item</Button>
          </div>
        </header>
        <div className="space-y-6">
          <StatsCards />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <RecentItems />
            </div>
            <div className="space-y-6">
              <RecentCollections />
              <PinnedItems />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
