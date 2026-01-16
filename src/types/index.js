// Type definitions (informal, for documentation)
// Note: Not using TypeScript, but keeping type structure for reference
// Consider: Should we migrate to TypeScript? Or use PropTypes? Or JSDoc?

/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {string} status - 'pending' | 'in-progress' | 'completed'
 * @property {string} priority - 'low' | 'medium' | 'high'
 * @property {string} assigneeId
 * @property {string} assigneeName
 * @property {string} dueDate
 * @property {string} createdAt
 * @property {string} updatedAt
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} avatar
 */
