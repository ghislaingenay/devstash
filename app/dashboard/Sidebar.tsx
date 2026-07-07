"use client";

import { Button } from "@/components/ui/button";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useMounted } from "@/src/hooks/use-mounted";
import { collections, itemTypes, user } from "@/src/lib/mock-data";
import { ChevronsLeft, Folder, Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Icon from "./Icon";

const Sidebar = () => {
  const isMounted = useMounted();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const favoriteCollections = collections.slice(0, 3);
  const recentCollections = collections.slice(3, 5);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="p-4 flex justify-between items-center">
        {!isCollapsed && <h1 className="text-2xl font-bold">DevStash</h1>}
        <Button variant="ghost" size="icon" onClick={toggleCollapse}>
          <ChevronsLeft
            className={`h-6 w-6 transition-transform ${
              isCollapsed ? "rotate-180" : ""
            }`}
          />
        </Button>
      </div>
      <nav className="flex-1 px-4 space-y-6">
        <div>
          {!isCollapsed && (
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Items
            </h3>
          )}
          <ul className="space-y-1">
            {itemTypes.map((type) => (
              <li key={type.id}>
                <Link
                  href={`/items/${type.name.toLowerCase()}`}
                  className="flex items-center p-2 text-base font-normal text-gray-300 rounded-lg hover:bg-gray-700"
                >
                  <Icon name={type.icon} color={type.color} className="mr-3" />
                  {!isCollapsed && <span>{type.name}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          {!isCollapsed && (
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Favorite Collections
            </h3>
          )}
          <ul className="space-y-1">
            {favoriteCollections.map((collection) => (
              <li key={collection.id}>
                <Link
                  href={`/collections/${collection.id}`}
                  className="flex items-center p-2 text-base font-normal text-gray-300 rounded-lg hover:bg-gray-700"
                >
                  <Folder className="mr-3" />
                  {!isCollapsed && <span>{collection.name}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          {!isCollapsed && (
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Most Recent
            </h3>
          )}
          <ul className="space-y-1">
            {recentCollections.map((collection) => (
              <li key={collection.id}>
                <Link
                  href={`/collections/${collection.id}`}
                  className="flex items-center p-2 text-base font-normal text-gray-300 rounded-lg hover:bg-gray-700"
                >
                  <Folder className="mr-3" />
                  {!isCollapsed && <span>{collection.name}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center">
          {!isCollapsed && (
            <>
              <div className="w-10 h-10 bg-gray-600 rounded-full mr-3"></div>
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-gray-400">{user.email}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  if (!isMounted) {
    return null;
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-64 h-screen p-4 border-r">
        <div className="flex flex-col h-full">
          <div className="flex flex-col h-0 flex-1 bg-card text-card-foreground">
            {sidebarContent}
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10">
            <Menu className="h-6 w-6" />
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-64 p-0 bg-card text-card-foreground"
          >
            {sidebarContent}
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default Sidebar;
