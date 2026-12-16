import { cn } from '@/lib/utils';
import './Container.css';

interface ContainerProps {
  children: React.ReactNode;
  size?: 'default' | 'narrow' | 'wide';
  className?: string;
}

export default function Container({
  children,
  size = 'default',
  className,
}: ContainerProps) {
  return (
    <div className={cn('ep-container', `ep-container--${size}`, className)}>
      {children}
    </div>
  );
}
