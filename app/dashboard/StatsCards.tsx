import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { collections, items } from "@/src/lib/mock-data";
import { Folder, Star, File, FolderKanban } from "lucide-react";
import React from "react";

const StatsCards = () => {
  const totalItems = items.length;
  const totalCollections = collections.length;
  const favoriteItems = items.filter((item) => item.isFavorite).length;
  const favoriteCollectionsCount = 3; // Mock data

  const stats = [
    {
      title: "Items",
      value: totalItems,
      icon: <File className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Collections",
      value: totalCollections,
      icon: <Folder className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Favorite Items",
      value: favoriteItems,
      icon: <Star className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Favorite Collections",
      value: favoriteCollectionsCount,
      icon: <FolderKanban className="h-4 w-4 text-muted-foreground" />,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;
