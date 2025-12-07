// Nominatim API configuration

export const NOMINATIM_CONFIG = {
  baseUrl: 'https://nominatim.openstreetmap.org',
  searchEndpoint: '/search',
  reverseEndpoint: '/reverse',
  detailsEndpoint: '/details',

  defaultParams: {
    format: 'json',
    addressdetails: 1,
    'accept-language': 'vi',
    countrycodes: 'vn',
  },

  searchParams: {
    limit: 10,
    bounded: 1,
    viewbox: '105.3,20.5,106.3,21.5', // Hanoi bbox (west,south,east,north)
  },

  // Rate limiting: max 1 request per second
  requestDelay: 1000,
};
