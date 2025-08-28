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
import useFormHook from "@/hooks/use-form";
import { setSelectedPrompt } from "@/lib/features/promptsSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { ApiResponse } from "@/lib/types";
import { findCreatedAgo } from "@/lib/utils/helpers";
import { ChevronUp, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState } from "react";

export function AppSidebar() {
  const { setTheme, theme } = useTheme();
  const allPrompts = useAppSelector((state) => state.prompts.allPrompts);
  const dispatch = useAppDispatch();
  const [mounted, setMounted] = useState(false);

  const { restorePromptsFn } = useFormHook();
  useEffect(() => {
    restorePromptsFn();
  }, []);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return null; // or a skeleton/placeholder
  }

  return (
    <Sidebar
      data-testid="sidebar"
      role="navigation"
      aria-label="App sidebar with history and theme settings"
    >
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel
            data-testid="history-label"
            id="history-label"
            className="text-xl font-bold"
            aria-label="Prompt history section"
            aria-selected
          >
            History
          </SidebarGroupLabel>
          <SidebarGroupContent
            data-testid="history-list"
            role="list"
            aria-labelledby="history-label"
          >
            <SidebarMenu className="gap-2">
              {allPrompts
                .toReversed()
                .slice(0, 5)
                .map((item: ApiResponse) => (
                  <SidebarMenuItem
                    key={item.id}
                    role="listitem"
                    data-testid="history-item"
                    className="cursor-pointer"
                  >
                    <SidebarMenuButton
                      asChild
                      className="h-20"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select prompt: ${item.prompt.slice(0, 25)}`}
                      onClick={() => dispatch(setSelectedPrompt(item))}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          dispatch(setSelectedPrompt(item));
                        }
                      }}
                    >
                      <div className="flex shadow-md border justify-between">
                        <div>
                          <h2 className="text-base font-sans2 font-semibold">
                            {item.prompt.slice(0, 25)}
                          </h2>
                          <p>{item.style}</p>
                          <p>{mounted ? findCreatedAgo(item.createdAt) : ""}</p>
                        </div>
                        <Image
                          className="h-10 object-cover ml-auto"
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
        <SidebarMenu
          role="menu"
          aria-label="Theme selection"
          data-testid="theme-menu"
        >
          <SidebarMenuItem role="none">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  role="button"
                  tabIndex={0}
                  aria-haspopup="menu"
                  aria-expanded={false}
                  aria-label="Toggle theme menu"
                >
                  {theme === "dark" ? <Moon /> : <Sun />}
                  Toggle Theme
                  <ChevronUp className="ml-auto" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                role="menu"
                aria-label="Theme selection"
                className="w-[--radix-popper-anchor-width]"
              >
                <DropdownMenuItem
                  role="menuitem"
                  data-testid="light-theme-menu-item"
                  tabIndex={0}
                  onClick={() => setTheme("light")}
                >
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem
                  role="menuitem"
                  tabIndex={0}
                  data-testid="dark-theme-menu-item"
                  onClick={() => setTheme("dark")}
                >
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem
                  role="menuitem"
                  tabIndex={0}
                  onClick={() => setTheme("system")}
                >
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
