'use client';

import { Children, PropsWithChildren } from 'react';
import { useTabs } from './Tabs';
import cx from '@/libs/cx';

interface TabSectionProps {
  className?: string;
}

export default function TabSection({ children, className }: PropsWithChildren<TabSectionProps>) {
  const { currentTab } = useTabs();

  return Children.map(children, (child, index) => {
    return currentTab === index && <div className={cx('w-full', className)}>{child}</div>;
  });
}
