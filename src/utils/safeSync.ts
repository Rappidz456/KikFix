export const safeAsync = async <T>(
  fn: () => Promise<T>,
  label?: string,
): Promise<T | null> => {
  try {
    return await fn();
  } catch (err) {
    // Keep errors visible in development and log minimal in production
    console.error(`❌ ${label || 'Async Error'}:`, err);
    return null;
  }
};
