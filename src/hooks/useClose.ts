import { useEffect, useRef } from 'react';

interface UseCloseDivProps {
  closeFunction?: (open: boolean) => void;
}

export function useClose<T extends Node = HTMLDivElement>({ closeFunction }: UseCloseDivProps) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        ref.current &&
        !ref.current.contains(event.target as Node) &&
        event.target !== document.activeElement
      ) {
        closeFunction?.(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [closeFunction]);

  return ref;
}
