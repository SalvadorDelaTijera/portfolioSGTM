"use client";

import { useEffect } from "react";

export const useTheme = () => {
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("portfolio-theme", "dark");
  }, []);

  return { theme: "dark" as const };
};
