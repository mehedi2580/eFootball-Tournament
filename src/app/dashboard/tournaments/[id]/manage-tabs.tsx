"use client";

import { ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Tabs } from "@/components/ui/tabs";

const TAB_VALUES = ["participants", "groups", "fixtures", "knockout", "standings", "settings"];

/**
 * Manage-page tabs with the active tab persisted in the URL (?tab=…), so a
 * refresh or shared link lands back on the same tab. `initialTab` is the
 * stage-aware default computed on the server.
 */
export function ManageTabs({
  initialTab,
  children,
}: {
  initialTab: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const param = searchParams.get("tab");
  const tab = param && TAB_VALUES.includes(param) ? param : initialTab;

  function onValueChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <Tabs value={tab} onValueChange={onValueChange}>
      {children}
    </Tabs>
  );
}
