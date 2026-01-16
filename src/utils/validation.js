// Validation utilities
// Note: Some forms use this, others have inline validation
// Consider consolidating validation logic

export function validateTask(task) {
  const errors = {};

  if (!task.title || task.title.trim().length === 0) {
    errors.title = 'Title is required';
  }

  if (task.title && task.title.length > 200) {
    errors.title = 'Title must be less than 200 characters';
  }

  if (task.dueDate) {
    const dueDate = new Date(task.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (dueDate < today) {
      errors.dueDate = 'Due date cannot be in the past';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
