export function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString();
}

export function truncateText(text, maxLength) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export const STATUS_COLORS = {
  pending: '#fff3cd',
  'in-progress': '#cfe2ff',
  completed: '#d1e7dd',
};
