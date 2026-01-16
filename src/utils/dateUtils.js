import { format, isPast, isToday, isFuture } from 'date-fns';

// Date utility functions
// Note: Some components use date-fns directly, others use these utilities
// Consider: Should we standardize on one approach?

export function formatTaskDate(dateString) {
  if (!dateString) return 'Not set';
  const date = new Date(dateString);
  if (isToday(date)) return 'Today';
  if (isPast(date)) return `Past: ${format(date, 'MMM d, yyyy')}`;
  if (isFuture(date)) return format(date, 'MMM d, yyyy');
  return format(date, 'MMM d, yyyy');
}

export function isOverdue(dateString) {
  if (!dateString) return false;
  const date = new Date(dateString);
  return isPast(date) && !isToday(date);
}
