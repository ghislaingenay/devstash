import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { items } from "@/src/lib/mock-data";
import React from "react";

interface ItemDrawerProps {
  itemId: string;
  isOpen: boolean;
  onClose: () => void;
}

const ItemDrawer = ({ itemId, isOpen, onClose }: ItemDrawerProps) => {
  const item = items.find((i) => i.id === itemId);

  return (
    <Drawer open={isOpen} onOpenChange={onClose} direction="right">
      <DrawerContent className="w-[400px] h-full">
        {item && (
          <div className="mx-auto w-full p-4">
            <DrawerHeader>
              <DrawerTitle>{item.title}</DrawerTitle>
              <DrawerDescription>
                {item.contentType === "url" ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    {item.url}
                  </a>
                ) : (
                  `Language: ${item.language}`
                )}
              </DrawerDescription>
            </DrawerHeader>
            <div className="p-4 pb-0">
              <p>Created at: {new Date(item.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
};

export default ItemDrawer;
