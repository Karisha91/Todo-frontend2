// utils/api.js
export const api = {
  get: (url) => fetchWithToken(url, 'GET'),
  post: (url, data) => fetchWithToken(url, 'POST', data),
  put: (url, data) => fetchWithToken(url, 'PUT', data),
  delete: (url) => fetchWithToken(url, 'DELETE'),
};

const fetchWithToken = async (url, method, data = null) => {
  const token = localStorage.getItem('jwtToken');
  const config = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
    },
  };

  if (data) {
    config.body = JSON.stringify(data);
  }

  const response = await fetch(url, config);
  return response;
};