/**
 * Get pagination parameters from request query
 * @param {Object} query - Express request query object
 * @param {Object} [options={}] - Additional options
 * @param {number} [options.defaultLimit=10] - Default results per page
 * @param {number} [options.maxLimit=100] - Cap for results per page
 * @returns {Object} { page, limit, skip, cursor }
 */
export const getPaginationParams = (query, { defaultLimit = 10, maxLimit = 100 } = {}) => {
  const page = Math.max(1, parseInt(query.page) || 1);
  const limit = Math.min(maxLimit, Math.max(1, parseInt(query.limit) || defaultLimit));
  const skip = (page - 1) * limit;
  const cursor = query.cursor;

  return { page, limit, skip, cursor };
};

/**
 * Generate pagination metadata for response
 * @param {Object} data - Result data
 * @param {number} data.totalItems - Total number of items
 * @param {number} data.page - Current page
 * @param {number} data.limit - Items per page
 * @returns {Object} Pagination metadata
 */
export const getPaginationMetadata = (totalItems, page, limit) => {
  const totalPages = Math.ceil(totalItems / limit);
  return {
    totalItems,
    totalPages,
    currentPage: page,
    pageSize: limit,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
};

export default {
  getPaginationParams,
  getPaginationMetadata,
};


