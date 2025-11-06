import * as React from "react";

type SidebarCtx = {
  isCollapsed: boolean;
  toggle: () => void;
  set: (v: boolean) => void;
};
const Ctx = React.createContext<SidebarCtx | null>(null);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const value = React.useMemo(
    () => ({
      isCollapsed,
      toggle: () => setIsCollapsed((v) => !v),
      set: setIsCollapsed,
    }),
    [isCollapsed]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSidebarContext() {
  const ctx = React.useContext(Ctx);
  if (!ctx)
    throw new Error("useSidebarContext must be used within SidebarProvider");
  return ctx;
}
