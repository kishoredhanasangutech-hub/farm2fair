
import React from 'react';
import { StarIcon } from './icons';
import { cn } from '../lib/utils';

interface StarRatingProps {
  rating: number;
  setRating?: (rating: number) => void;
  className?: string;
  iconClassName?: string;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, setRating, className, iconClassName }) => {
  const isInteractive = !!setRating;
  const [hoverRating, setHoverRating] = React.useState(0);

  const onMouseEnter = (index: number) => {
    if (!isInteractive) return;
    setHoverRating(index);
  };

  const onMouseLeave = () => {
    if (!isInteractive) return;
    setHoverRating(0);
  };

  const onClick = (index: number) => {
    if (!isInteractive) return;
    setRating(index);
  };

  return (
    <div className={cn('flex items-center space-x-1', className)}>
      {[...Array(5)].map((_, i) => {
        const starValue = i + 1;
        return (
          <StarIcon
            key={i}
            className={cn(
              'w-5 h-5',
              starValue <= (hoverRating || rating) ? 'text-amber-500' : 'text-gray-300 dark:text-gray-600',
              isInteractive && 'cursor-pointer transition-transform hover:scale-125',
              iconClassName
            )}
            onClick={() => onClick(starValue)}
            onMouseEnter={() => onMouseEnter(starValue)}
            onMouseLeave={onMouseLeave}
          />
        );
      })}
    </div>
  );
};

export default StarRating;