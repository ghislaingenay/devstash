import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { collections } from "@/src/lib/mock-data";
import Link from "next/link";
import React from "react";

const RecentCollections = () => {
  const recentCollections = collections.slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Collections</CardTitle>
        <CardDescription>
          Your most recently accessed collections.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {recentCollections.map((collection) => (
            <li key={collection.id}>
              <Link
                href={`/collections/${collection.id}`}
                className="hover:underline"
              >
                {collection.name}
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default RecentCollections;
