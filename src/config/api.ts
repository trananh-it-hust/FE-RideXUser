export const API_CONFIG = {
  BASE_URL: 'https://api.ridex.com', // Thay đổi URL này theo backend của bạn
  TIMEOUT: 30000,
  
  ENDPOINTS: {
    // Auth
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh',
    
    // User
    USER_PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/update',
    
    // Rides
    REQUEST_RIDE: '/rides/request',
    CANCEL_RIDE: '/rides/cancel',
    GET_RIDE_HISTORY: '/rides/history',
    GET_RIDE_DETAIL: '/rides/:id',
    RATE_RIDE: '/rides/:id/rate',
    
    // Drivers
    GET_NEARBY_DRIVERS: '/drivers/nearby',
    GET_DRIVER_INFO: '/drivers/:id',
    
    // Locations
    SEARCH_LOCATION: '/locations/search',
    GET_ROUTE: '/locations/route',
    
    // Payments
    GET_PAYMENT_METHODS: '/payments/methods',
    ADD_PAYMENT_METHOD: '/payments/add',
    DELETE_PAYMENT_METHOD: '/payments/:id',
  },
};
