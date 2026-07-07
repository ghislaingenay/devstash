import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { items } from "@/src/lib/mock-data";
import Link from "next/link";
import React from "react";

const PinnedItems = () => {
  const pinnedItems = items.filter((item) => item.isPinned);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pinned Items</CardTitle>
        <CardDescription>Your most important items.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {pinnedItems.map((item) => (
            <li key={item.id}>
              <Link href={`/items/${item.id}`} className="hover:underline">
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default PinnedItems;
