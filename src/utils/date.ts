const pad = (value: number): string => String(value).padStart(2, '0');

export const toDayKey = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const getMonthCalendarDays = (date: Date): Date[] => {
  const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
  const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const leadingDays = firstDay.getDay();
  const days: Date[] = [];

  for (let i = leadingDays; i > 0; i -= 1) {
    days.push(new Date(date.getFullYear(), date.getMonth(), 1 - i));
  }

  for (let i = 1; i <= daysInMonth; i += 1) {
    days.push(new Date(date.getFullYear(), date.getMonth(), i));
  }

  const trailingDays = days.length % 7 === 0 ? 0 : 7 - (days.length % 7);
  for (let i = 1; i <= trailingDays; i += 1) {
    days.push(new Date(date.getFullYear(), date.getMonth() + 1, i));
  }

  return days;
};

export const getMonthTitle = (date: Date): string =>
  date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
