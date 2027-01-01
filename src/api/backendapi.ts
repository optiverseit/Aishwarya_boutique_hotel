// Backend API Configuration & Client for Aishwarya Boutique Hotel (Laravel Sanctum API)

const LIVE_HOSTNAMES = new Set([
  'aishwaryaboutiquehotel.com',
  'www.aishwaryaboutiquehotel.com',
  'aishwaryaboutiquehotel.com.np',
  'www.aishwaryaboutiquehotel.com.np',
]);

function resolveApiBaseUrl(): string {
  if (
    typeof window !== 'undefined' &&
    LIVE_HOSTNAMES.has(window.location.hostname.toLowerCase())
  ) {
    return 'https://api.aishwaryaboutiquehotel.com.np/api';
  }

  return (
    (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
    'https://aishwariya-backend.onrender.com/api'
  ).replace(/\/+$/, '');
}

export const API_BASE_URL: string = resolveApiBaseUrl();

const AUTH_TOKEN_STORAGE_KEY = 'abh_auth_token';

export function getAuthToken(): string | null {
  try {
    return sessionStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setAuthToken(token: string): void {
  try {
    sessionStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function clearAuthToken(): void {
  try {
    sessionStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
    localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;
  data?: unknown;

  constructor(
    message: string,
    status: number,
    errors?: Record<string, string[]>,
    data?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
    this.data = data;
  }
}

export type QueryParams = Record<string, string | number | boolean | undefined | null>;

function buildQueryString(params?: QueryParams): string {
  if (!params) return '';
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.append(key, String(value));
    }
  });
  const qs = search.toString();
  return qs ? `?${qs}` : '';
}

export interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  params?: QueryParams;
  token?: string | null;
}

export async function apiRequest<T = unknown>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const { body, params, token, headers, ...rest } = options;
  const url = `${API_BASE_URL}${endpoint}${buildQueryString(params)}`;
  const authToken = token !== undefined ? token : getAuthToken();

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  const requestHeaders: Record<string, string> = {
    Accept: 'application/json',
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    ...(headers as Record<string, string> | undefined),
  };

  const response = await fetch(url, {
    ...rest,
    headers: requestHeaders,
    body:
      body === undefined
        ? undefined
        : isFormData
          ? (body as FormData)
          : JSON.stringify(body),
  });

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : await response.text().catch(() => null);

  if (!response.ok) {
    const errObj = (payload && typeof payload === 'object' ? payload : {}) as {
      message?: string;
      errors?: Record<string, string[]>;
    };
    throw new ApiError(
      errObj.message || `Request failed with status ${response.status}`,
      response.status,
      errObj.errors,
      payload
    );
  }

  return payload as T;
}

export const API_ENDPOINTS = {
  auth: {
    register: '/auth/register',
    login: '/auth/login',
    verifyEmailOtp: '/auth/verify-email-otp',
    forgotPassword: '/auth/forgot-password',
    verifyResetOtp: '/auth/verify-reset-otp',
    resetPassword: '/auth/reset-password',
    logout: '/auth/logout',
    updateProfile: '/profile',
    uploadAvatar: '/profile/avatar',
  },
  categories: {
    index: '/categories',
    byType: (type: string) => `/categories/type/${encodeURIComponent(type)}`,
    show: (id: number | string) => `/categories/${id}`,
    cmsIndex: '/categories/cms',
    store: '/categories',
    update: (id: number | string) => `/categories/${id}`,
    status: (id: number | string) => `/categories/${id}/status`,
    delete: (id: number | string) => `/categories/${id}`,
  },
  rooms: {
    index: '/rooms',
    show: (idOrSlug: number | string) => `/rooms/${encodeURIComponent(String(idOrSlug))}`,
    available: '/rooms/available',
    cmsIndex: '/rooms/cms',
    store: '/rooms',
    update: (id: number | string) => `/rooms/${id}`,
    status: (id: number | string) => `/rooms/${id}/status`,
    delete: (id: number | string) => `/rooms/${id}`,
  },
  conciergePreferences: {
    index: '/concierge-preferences',
    cmsIndex: '/concierge-preferences/cms',
    show: (id: number | string) => `/concierge-preferences/${id}`,
    store: '/concierge-preferences',
    update: (id: number | string) => `/concierge-preferences/${id}`,
    status: (id: number | string) => `/concierge-preferences/${id}/status`,
    delete: (id: number | string) => `/concierge-preferences/${id}`,
  },
  experiences: {
    index: '/experiences',
    show: (idOrSlug: number | string) => `/experiences/${encodeURIComponent(String(idOrSlug))}`,
    cmsIndex: '/experiences/cms',
    store: '/experiences',
    update: (id: number | string) => `/experiences/${id}`,
    status: (id: number | string) => `/experiences/${id}/status`,
    delete: (id: number | string) => `/experiences/${id}`,
  },
  offers: {
    index: '/offers',
    show: (idOrSlug: number | string) => `/offers/${encodeURIComponent(String(idOrSlug))}`,
    cmsIndex: '/offers/cms',
    store: '/offers',
    update: (id: number | string) => `/offers/${id}`,
    status: (id: number | string) => `/offers/${id}/status`,
    delete: (id: number | string) => `/offers/${id}`,
  },
  bookings: {
    requestBooking: '/booking-request',
    myBookings: '/bookings/my',
    cmsIndex: '/bookings/cms',
    show: (id: number | string) => `/bookings/${id}`,
    status: (id: number | string) => `/bookings/${id}/status`,
    delete: (id: number | string) => `/bookings/${id}`,
  },
  dining: {
    index: '/dining',
    show: (idOrSlug: number | string) => `/dining/${encodeURIComponent(String(idOrSlug))}`,
    cmsIndex: '/cms/dining',
    store: '/cms/dining',
    update: (id: number | string) => `/cms/dining/${id}`,
    status: (id: number | string) => `/cms/dining/${id}/status`,
    delete: (id: number | string) => `/cms/dining/${id}`,
  },
  blogs: {
    index: '/blogs',
    show: (idOrSlug: number | string) => `/blogs/${encodeURIComponent(String(idOrSlug))}`,
    cmsIndex: '/cms/blogs',
    store: '/cms/blogs',
    update: (id: number | string) => `/cms/blogs/${id}`,
    status: (id: number | string) => `/cms/blogs/${id}/status`,
    delete: (id: number | string) => `/cms/blogs/${id}`,
  },
  galleries: {
    index: '/galleries',
    show: (idOrSlug: number | string) => `/galleries/${encodeURIComponent(String(idOrSlug))}`,
    cmsIndex: '/cms/galleries',
    store: '/cms/galleries',
    update: (id: number | string) => `/cms/galleries/${id}`,
    status: (id: number | string) => `/cms/galleries/${id}/status`,
    delete: (id: number | string) => `/cms/galleries/${id}`,
  },
  roles: {
    cmsIndex: '/roles/cms',
    activeRole: '/roles/active-role',
    show: (id: number | string) => `/roles/${id}`,
    store: '/roles/store',
    update: (id: number | string) => `/roles/${id}`,
    status: (id: number | string) => `/roles/${id}/status`,
    delete: (id: number | string) => `/roles/${id}`,
  },
} as const;

export type Payload = Record<string, unknown> | FormData;

export const authApi = {
  register: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.auth.register, { method: 'POST', body: data }),
  login: <T = unknown>(data: { email: string; password: string }) =>
    apiRequest<T>(API_ENDPOINTS.auth.login, { method: 'POST', body: data }),
  verifyEmailOtp: <T = unknown>(data: { email: string; otp: string }) =>
    apiRequest<T>(API_ENDPOINTS.auth.verifyEmailOtp, { method: 'POST', body: data }),
  forgotPassword: <T = unknown>(data: { email: string }) =>
    apiRequest<T>(API_ENDPOINTS.auth.forgotPassword, { method: 'POST', body: data }),
  verifyResetOtp: <T = unknown>(data: { email: string; otp: string }) =>
    apiRequest<T>(API_ENDPOINTS.auth.verifyResetOtp, { method: 'POST', body: data }),
  resetPassword: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.auth.resetPassword, { method: 'POST', body: data }),
  logout: <T = unknown>() =>
    apiRequest<T>(API_ENDPOINTS.auth.logout, { method: 'POST' }),
  updateProfile: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.auth.updateProfile, { method: 'PUT', body: data }),
  uploadProfilePicture: <T = unknown>(formData: FormData) =>
    apiRequest<T>(API_ENDPOINTS.auth.uploadAvatar, { method: 'POST', body: formData }),
};

export const categoriesApi = {
  index: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.categories.index, { method: 'GET', params }),
  getByType: <T = unknown>(type: string, params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.categories.byType(type), { method: 'GET', params }),
  show: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.categories.show(id), { method: 'GET' }),
  cmsIndex: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.categories.cmsIndex, { method: 'GET', params }),
  store: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.categories.store, { method: 'POST', body: data }),
  update: <T = unknown>(id: number | string, data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.categories.update(id), { method: 'PUT', body: data }),
  changeStatus: <T = unknown>(id: number | string, data?: Payload) =>
    apiRequest<T>(API_ENDPOINTS.categories.status(id), { method: 'PUT', body: data }),
  delete: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.categories.delete(id), { method: 'DELETE' }),
};

export const roomsApi = {
  index: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.rooms.index, { method: 'GET', params }),
  show: <T = unknown>(idOrSlug: number | string) =>
    apiRequest<T>(API_ENDPOINTS.rooms.show(idOrSlug), { method: 'GET' }),
  available: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.rooms.available, { method: 'GET', params }),
  cmsIndex: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.rooms.cmsIndex, { method: 'GET', params }),
  store: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.rooms.store, { method: 'POST', body: data }),
  update: <T = unknown>(id: number | string, data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.rooms.update(id), { method: 'PUT', body: data }),
  changeStatus: <T = unknown>(id: number | string, data?: Payload) =>
    apiRequest<T>(API_ENDPOINTS.rooms.status(id), { method: 'PUT', body: data }),
  delete: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.rooms.delete(id), { method: 'DELETE' }),
};

export const conciergePreferencesApi = {
  index: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.conciergePreferences.index, { method: 'GET', params }),
  cmsIndex: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.conciergePreferences.cmsIndex, { method: 'GET', params }),
  show: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.conciergePreferences.show(id), { method: 'GET' }),
  store: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.conciergePreferences.store, { method: 'POST', body: data }),
  update: <T = unknown>(id: number | string, data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.conciergePreferences.update(id), { method: 'PUT', body: data }),
  changeStatus: <T = unknown>(id: number | string, data?: Payload) =>
    apiRequest<T>(API_ENDPOINTS.conciergePreferences.status(id), { method: 'PUT', body: data }),
  delete: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.conciergePreferences.delete(id), { method: 'DELETE' }),
};

export const experiencesApi = {
  index: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.experiences.index, { method: 'GET', params }),
  show: <T = unknown>(idOrSlug: number | string) =>
    apiRequest<T>(API_ENDPOINTS.experiences.show(idOrSlug), { method: 'GET' }),
  cmsIndex: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.experiences.cmsIndex, { method: 'GET', params }),
  store: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.experiences.store, { method: 'POST', body: data }),
  update: <T = unknown>(id: number | string, data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.experiences.update(id), { method: 'PUT', body: data }),
  changeStatus: <T = unknown>(id: number | string, data?: Payload) =>
    apiRequest<T>(API_ENDPOINTS.experiences.status(id), { method: 'PUT', body: data }),
  delete: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.experiences.delete(id), { method: 'DELETE' }),
};

export const offersApi = {
  index: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.offers.index, { method: 'GET', params }),
  show: <T = unknown>(idOrSlug: number | string) =>
    apiRequest<T>(API_ENDPOINTS.offers.show(idOrSlug), { method: 'GET' }),
  cmsIndex: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.offers.cmsIndex, { method: 'GET', params }),
  store: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.offers.store, { method: 'POST', body: data }),
  update: <T = unknown>(id: number | string, data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.offers.update(id), { method: 'PUT', body: data }),
  changeStatus: <T = unknown>(id: number | string, data?: Payload) =>
    apiRequest<T>(API_ENDPOINTS.offers.status(id), { method: 'PUT', body: data }),
  delete: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.offers.delete(id), { method: 'DELETE' }),
};

export const bookingsApi = {
  requestBooking: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.bookings.requestBooking, { method: 'POST', body: data }),
  myBookings: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.bookings.myBookings, { method: 'GET', params }),
  cmsIndex: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.bookings.cmsIndex, { method: 'GET', params }),
  show: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.bookings.show(id), { method: 'GET' }),
  changeStatus: <T = unknown>(id: number | string, data?: Payload) =>
    apiRequest<T>(API_ENDPOINTS.bookings.status(id), { method: 'PUT', body: data }),
  delete: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.bookings.delete(id), { method: 'DELETE' }),
};

export const diningApi = {
  index: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.dining.index, { method: 'GET', params }),
  show: <T = unknown>(idOrSlug: number | string) =>
    apiRequest<T>(API_ENDPOINTS.dining.show(idOrSlug), { method: 'GET' }),
  cmsIndex: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.dining.cmsIndex, { method: 'GET', params }),
  store: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.dining.store, { method: 'POST', body: data }),
  update: <T = unknown>(
    id: number | string,
    data: Payload,
    method: 'PUT' | 'POST' = data instanceof FormData ? 'POST' : 'PUT'
  ) => apiRequest<T>(API_ENDPOINTS.dining.update(id), { method, body: data }),
  changeStatus: <T = unknown>(id: number | string, data?: Payload) =>
    apiRequest<T>(API_ENDPOINTS.dining.status(id), { method: 'PATCH', body: data }),
  delete: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.dining.delete(id), { method: 'DELETE' }),
};

export const blogsApi = {
  index: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.blogs.index, { method: 'GET', params }),
  show: <T = unknown>(idOrSlug: number | string) =>
    apiRequest<T>(API_ENDPOINTS.blogs.show(idOrSlug), { method: 'GET' }),
  cmsIndex: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.blogs.cmsIndex, { method: 'GET', params }),
  store: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.blogs.store, { method: 'POST', body: data }),
  update: <T = unknown>(
    id: number | string,
    data: Payload,
    method: 'PUT' | 'POST' = data instanceof FormData ? 'POST' : 'PUT'
  ) => apiRequest<T>(API_ENDPOINTS.blogs.update(id), { method, body: data }),
  changeStatus: <T = unknown>(id: number | string, data?: Payload) =>
    apiRequest<T>(API_ENDPOINTS.blogs.status(id), { method: 'PATCH', body: data }),
  delete: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.blogs.delete(id), { method: 'DELETE' }),
};

export const galleriesApi = {
  index: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.galleries.index, { method: 'GET', params }),
  show: <T = unknown>(idOrSlug: number | string) =>
    apiRequest<T>(API_ENDPOINTS.galleries.show(idOrSlug), { method: 'GET' }),
  cmsIndex: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.galleries.cmsIndex, { method: 'GET', params }),
  store: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.galleries.store, { method: 'POST', body: data }),
  update: <T = unknown>(
    id: number | string,
    data: Payload,
    method: 'PUT' | 'POST' = data instanceof FormData ? 'POST' : 'PUT'
  ) => apiRequest<T>(API_ENDPOINTS.galleries.update(id), { method, body: data }),
  changeStatus: <T = unknown>(id: number | string, data?: Payload) =>
    apiRequest<T>(API_ENDPOINTS.galleries.status(id), { method: 'PATCH', body: data }),
  delete: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.galleries.delete(id), { method: 'DELETE' }),
};

export const rolesApi = {
  cmsIndex: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.roles.cmsIndex, { method: 'GET', params }),
  activeRoles: <T = unknown>(params?: QueryParams) =>
    apiRequest<T>(API_ENDPOINTS.roles.activeRole, { method: 'GET', params }),
  show: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.roles.show(id), { method: 'GET' }),
  store: <T = unknown>(data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.roles.store, { method: 'POST', body: data }),
  update: <T = unknown>(id: number | string, data: Payload) =>
    apiRequest<T>(API_ENDPOINTS.roles.update(id), { method: 'PUT', body: data }),
  changeStatus: <T = unknown>(id: number | string, data?: Payload) =>
    apiRequest<T>(API_ENDPOINTS.roles.status(id), { method: 'PUT', body: data }),
  delete: <T = unknown>(id: number | string) =>
    apiRequest<T>(API_ENDPOINTS.roles.delete(id), { method: 'DELETE' }),
};

export const backendApi = {
  auth: authApi,
  categories: categoriesApi,
  rooms: roomsApi,
  conciergePreferences: conciergePreferencesApi,
  experiences: experiencesApi,
  offers: offersApi,
  bookings: bookingsApi,
  dining: diningApi,
  blogs: blogsApi,
  galleries: galleriesApi,
  roles: rolesApi,
};

export default backendApi;
