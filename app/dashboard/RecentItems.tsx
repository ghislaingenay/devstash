"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { items, itemTypes } from "@/src/lib/mock-data";
import React, { useState } from "react";
import Icon from "./Icon";
import ItemDrawer from "./ItemDrawer";

const RecentItems = () => {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const recentItems = items.slice(0, 10);

  const handleItemClick = (itemId: string) => {
    setSelectedItemId(itemId);
  };

  const handleCloseDrawer = () => {
    setSelectedItemId(null);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Recent Items</CardTitle>
          <CardDescription>Your 10 most recent items.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {recentItems.map((item) => {
              const itemType = itemTypes.find(
                (type) => type.id === item.typeId,
              );
              return (
                <li
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className="cursor-pointer hover:underline flex items-center"
                >
                  {itemType && (
                    <Icon
                      name={itemType.icon}
                      color={itemType.color}
                      className="mr-3"
                    />
                  )}
                  {item.title}
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
      {selectedItemId && (
        <ItemDrawer
          itemId={selectedItemId}
          isOpen={!!selectedItemId}
          onClose={handleCloseDrawer}
        />
      )}
    </>
  );
};

export default RecentItems;
