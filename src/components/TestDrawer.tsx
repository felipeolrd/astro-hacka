"use client";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export default function TestDrawer() {
  return (
    <Drawer>
      <DrawerTrigger className="border px-4 py-2 rounded">
        Open Drawer
      </DrawerTrigger>

      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Drawer Working 🎉</DrawerTitle>
        </DrawerHeader>

        <div className="p-4">
          If you can see this, the Drawer is working.
        </div>
      </DrawerContent>
    </Drawer>
  );
}