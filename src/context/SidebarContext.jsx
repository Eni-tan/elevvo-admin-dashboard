import { createContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const SidebarContext = createContext();

export function SidebarProvider({ children }) {
  const [isCollapsed, setIsCollapsed] = useLocalStorage("sidebarCollapsed", false);

  return (
    <SidebarContext.Provider value={{ isCollapsed, setIsCollapsed }}>
      {children}
    </SidebarContext.Provider>
  );
}
