'use client';
import { Children, cloneElement, PropsWithChildren, isValidElement, ReactElement } from 'react';
import { useTabs } from './Tabs';
import { TabButtonProps } from './TabButton';

export default function TabHeader({ children }: PropsWithChildren) {
  const { currentTab, onTabChange } = useTabs();

  return (
    <header className="flex w-full items-center border-b border-slate-200">
      {Children.map(
        children,
        (child, idx) =>
          isValidElement(child) &&
          cloneElement(child as ReactElement<TabButtonProps>, {
            isActive: currentTab === idx,
            onClick: () => {
              onTabChange(idx);
              (child as ReactElement<TabButtonProps>).props.onClick?.();
            },
          }),
      )}
    </header>
  );
}
