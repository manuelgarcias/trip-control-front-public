export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/login',
    PROFILE: '/auth/me',
  },
  TENANCY: {
    GET: '/api/getTenancyData',
  },
  USERS: {
    ROOT: '/users',
  },
  // agrega más módulos aquí
} as const;
