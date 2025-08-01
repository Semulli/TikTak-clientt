import axios from "axios";

// Input sanitization funksiyası
export const sanitizeInput = (input: string): string => {
  if (typeof input !== 'string') return '';
  
  return input
    .trim()
    .replace(/[<>]/g, '') // HTML tag-ləri sil
    .replace(/javascript:/gi, '') // JavaScript protocol-ları sil
    .replace(/on\w+=/gi, '') // Event handler-ləri sil
    .replace(/script/gi, '') // Script tag-ləri sil
    .replace(/iframe/gi, '') // Iframe tag-ləri sil
    .replace(/object/gi, '') // Object tag-ləri sil
    .replace(/embed/gi, ''); // Embed tag-ləri sil
};

// Rate limiting üçün request counter
const requestCounts: { [key: string]: { count: number; resetTime: number } } = {};

// Rate limiting funksiyası
const checkRateLimit = (endpoint: string, limit: number = 10, windowMs: number = 60000): boolean => {
  const now = Date.now();
  const key = endpoint;
  
  if (!requestCounts[key] || now > requestCounts[key].resetTime) {
    requestCounts[key] = { count: 1, resetTime: now + windowMs };
    return true;
  }
  
  if (requestCounts[key].count >= limit) {
    return false;
  }
  
  requestCounts[key].count++;
  return true;
};

const api = axios.create({
  baseURL: "https://api.sarkhanrahimli.dev/api/tiktak",
  headers: {
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest", // CSRF protection üçün
  },
  timeout: 10000, // 10 saniyə timeout
});

// ✅ Request interceptor - təhlükəsizlik tədbirləri
api.interceptors.request.use((config) => {
  // Rate limiting yoxlaması
  const endpoint = config.url || '';
  if (!checkRateLimit(endpoint)) {
    throw new Error('Rate limit exceeded. Please try again later.');
  }

  // Input sanitization (excluding address field for better UX)
  if (config.data && typeof config.data === 'object') {
    const sanitizedData = Object.keys(config.data).reduce((acc, key) => {
      const value = config.data[key];
      if (typeof value === 'string') {
        // Ünvan sahəsini sanitize etmə (backspace problemi üçün)
        if (key === 'address') {
          acc[key] = value;
        } else {
          acc[key] = sanitizeInput(value);
        }
      } else if (Array.isArray(value)) {
        acc[key] = value.map(item => typeof item === 'string' ? sanitizeInput(item) : item);
      } else {
        acc[key] = value;
      }
      return acc;
    }, {} as any);
    config.data = sanitizedData;
  }

  // Token əlavə et
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
  }

  // Request timestamp əlavə et (replay attack-ləri önləmək üçün)
  config.headers["X-Request-Timestamp"] = Date.now().toString();

  return config;
});

// ✅ Response interceptor - təhlükəsizlik yoxlamaları
api.interceptors.response.use(
  (response) => {
    // Response validation
    if (response.data && typeof response.data === 'object') {
      // XSS protection - response data-nı sanitize et
      const sanitizeResponse = (obj: any): any => {
        if (typeof obj === 'string') {
          return sanitizeInput(obj);
        }
        if (Array.isArray(obj)) {
          return obj.map(sanitizeResponse);
        }
        if (obj && typeof obj === 'object') {
          const sanitized: any = {};
          for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
              sanitized[key] = sanitizeResponse(obj[key]);
            }
          }
          return sanitized;
        }
        return obj;
      };
      
      response.data = sanitizeResponse(response.data);
    }
    
    return response;
  },
  (error) => {
    // Error handling və təhlükəsizlik
    if (typeof window !== "undefined") {
      if (error.response?.status === 401) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("user");
        window.location.href = "/login";
      } else if (error.response?.status === 403) {
        console.error("Access forbidden - possible CSRF attack");
        // CSRF attack şübhəsi - istifadəçini yenidən login et
        localStorage.removeItem("access_token");
        localStorage.removeItem("user");
        window.location.href = "/login";
      } else if (error.response?.status === 429) {
        console.error("Rate limit exceeded");
        // Rate limit exceeded - istifadəçiyə mesaj göstər
        if (window.toast) {
          window.toast.error("Çoxlu sorğu göndərdiniz. Zəhmət olmasa bir az gözləyin.");
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
