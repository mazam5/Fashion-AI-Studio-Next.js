"use client";

import * as React from "react";
import { useTheme } from "next-themes";

import { Switch } from "./ui/switch";

export function ModeToggle() {
  const { setTheme, theme } = useTheme();
  const [checked, setChecked] = React.useState(false);

  React.useEffect(() => {
    if (theme === "dark") {
      setChecked(true);
    } else {
      setChecked(false);
    }
  }, [theme]);

  const handleModeChange = (value: boolean) => {
    setChecked(value);
    setTheme(value ? "dark" : "light");
  };

  return (
    <div>
      <Switch
        checked={checked}
        onCheckedChange={handleModeChange}
        id="mode-toggle"
        name="mode-toggle"
      />
    </div>
  );
}
