import cx from '@/libs/cx';
import { LuStar } from 'react-icons/lu';

interface StarProps {
  rating: number;
  reviewCount: number;
}

export default function Star({ rating, reviewCount }: StarProps) {
  return (
    <div className="flex items-center gap-1">
      <span className="flex items-center">
        {Array.from({ length: 5 }, (_, index) => (
          <LuStar
            key={index}
            className={cx(
              'text-primary size-4',
              index < Math.round(rating) ? 'fill-current' : 'text-slate-300',
            )}
          />
        ))}
      </span>
      <p className="text-sm text-slate-500">{reviewCount} opinión</p>
    </div>
  );
}
