const enabled = import.meta.env.MODE !== 'production';
export const log = (...args: unknown[]) => enabled && console.log('[LOG]', ...args);
export const warn = (...args: unknown[]) => enabled && console.warn('[WARN]', ...args);
export const error = (...args: unknown[]) => enabled && console.error('[ERR]', ...args);