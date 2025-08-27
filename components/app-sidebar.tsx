"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { setSelectedPrompt } from "@/lib/features/promptsSlice";
import useHelpers from "@/hooks/use-helpers";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { ApiResponse } from "@/lib/types";
import { ChevronUp, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState } from "react";

export function AppSidebar() {
  const { setTheme, theme } = useTheme();
  const allPrompts = useAppSelector((state) => state.prompts.allPrompts);
  const dispatch = useAppDispatch();
  const [mounted, setMounted] = useState(false);

  const { restorePromptsFn, findCreatedAgo } = useHelpers();
  useEffect(() => {
    restorePromptsFn();
  }, []);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return null; // or a skeleton/placeholder
  }

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xl font-bold">
            History
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {allPrompts
                .toReversed()
                .slice(0, 5)
                .map((item: ApiResponse) => (
                  <SidebarMenuItem key={item.id} className="cursor-pointer">
                    <SidebarMenuButton
                      asChild
                      className="h-20"
                      onClick={() => dispatch(setSelectedPrompt(item))}
                    >
                      <div className="flex shadow-md border">
                        <div className="p-0">
                          <h2 className="text-base font-sans2 font-semibold">
                            {item.prompt.slice(0, 25)}
                          </h2>
                          <p>{item.style}</p>
                          <p>{mounted ? findCreatedAgo(item.createdAt) : ""}</p>
                        </div>
                        <Image
                          className="ml-auto h-10 object-cover"
                          src={item.imageUrl}
                          alt={item.prompt}
                          width={40}
                          height={40}
                        />
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton>
                  {theme === "dark" ? <Moon /> : <Sun />}
                  Toggle Theme
                  <ChevronUp className="ml-auto" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                className="w-[--radix-popper-anchor-width]"
              >
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  System
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
