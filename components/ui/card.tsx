import { cn } from '@/lib/utils/cn';

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-xl border border-muted bg-white/40 p-4 dark:bg-white/5', className)} {...props} />;
}
