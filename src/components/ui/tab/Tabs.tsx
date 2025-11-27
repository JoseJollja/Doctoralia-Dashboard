'use client';

import { createContext, PropsWithChildren, useContext, useState } from 'react';

interface TabsProviderProps {
  currentTab: number;
  onTabChange: (tab: number) => void;
}

interface TabsProps {
  className?: string;
}

const TabsContext = createContext<TabsProviderProps | undefined>(undefined);

export default function Tabs({ children, className }: PropsWithChildren<TabsProps>) {
  const [currentTab, setCurrentTab] = useState(0);

  return (
    <TabsContext value={{ currentTab, onTabChange: setCurrentTab }}>
      <div className={className}>{children}</div>
    </TabsContext>
  );
}

export function useTabs() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('useTabs must be used within a Tabs provider');
  }
  return context;
}
