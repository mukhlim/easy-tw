import * as React from 'react';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DayPicker } from 'react-day-picker';
import { layoutStore } from '@/store/layout-store';

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  const { bg, fg, accent } = layoutStore.getCalendarColors();

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3 rounded-md', className)}
      style={{
        ['--calendar-bg' as any]: bg,
        ['--calendar-fg' as any]: fg,
        ['--calendar-accent' as any]: accent,
        background: 'var(--calendar-bg)',
        color: 'var(--calendar-fg)',
      }}
      classNames={{
        months: 'relative flex flex-col sm:flex-row gap-4',
        month: 'w-full',
        month_caption:
          'relative mx-10 mb-2 flex h-8 items-center justify-center font-medium text-[var(--calendar-fg)]',
        caption_label: 'text-sm',
        nav: 'absolute top-0 flex w-full justify-between z-10',
        button_previous: cn(
          buttonVariants({ variant: 'ghost' }),
          'size-8 p-0 opacity-70 hover:opacity-100 text-[var(--calendar-fg)]'
        ),
        button_next: cn(
          buttonVariants({ variant: 'ghost' }),
          'size-8 p-0 opacity-70 hover:opacity-100 text-[var(--calendar-fg)]'
        ),
        weekday: 'size-8 p-0 text-xs font-medium opacity-80 text-[var(--calendar-fg)]',
        day_button: cn(
          'cursor-pointer flex size-8 items-center justify-center rounded-md transition',
          'hover:bg-[var(--calendar-accent)] hover:text-white',
          'data-[selected]:bg-[var(--calendar-accent)] data-[selected]:text-white',
          'data-[disabled]:opacity-30 data-[outside]:opacity-50',
          'text-[var(--calendar-fg)]'
        ),
        day: 'group size-8 px-0 py-px text-sm text-[var(--calendar-fg)]',
        today: 'relative font-semibold text-[var(--calendar-accent)]',
        outside: 'opacity-50',
        hidden: 'invisible',
        week_number: 'size-8 p-0 text-xs font-medium opacity-70 text-[var(--calendar-fg)]',
        ...classNames,
      }}
      components={{
        Chevron: (props) =>
          props.orientation === 'left' ? (
            <ChevronLeft className="h-4 w-4 opacity-70 hover:opacity-100 text-[var(--calendar-fg)]" />
          ) : (
            <ChevronRight className="h-4 w-4 opacity-70 hover:opacity-100 text-[var(--calendar-fg)]" />
          ),
      }}
      {...props}
    />
  );
}

export { Calendar };
