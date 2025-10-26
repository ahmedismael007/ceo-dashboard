// API utilities for handling CORS and request configurations

export const getApiHeaders = () => {
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    // Add any authentication headers if needed
    // 'Authorization': `Bearer ${token}`,
  };
};

export const handleApiError = (error: any) => {
  console.error('API Error:', error);
  
  if (error.name === 'TypeError' && error.message.includes('fetch')) {
    return {
      message: 'Unable to connect to the server. Please check if the backend is running on http://127.0.0.1:8000',
      type: 'connection_error'
    };
  }
  
  if (error.status === 404) {
    return {
      message: 'The requested resource was not found.',
      type: 'not_found'
    };
  }
  
  if (error.status >= 500) {
    return {
      message: 'Server error occurred. Please try again later.',
      type: 'server_error'
    };
  }
  
  return {
    message: error.message || 'An unexpected error occurred.',
    type: 'unknown_error'
  };
};

export const isBackendAvailable = async (): Promise<boolean> => {
  try {
    const response = await fetch('http://127.0.0.1:8000/api/projects', {
      method: 'GET',
      headers: getApiHeaders(),
    });
    return response.ok;
  } catch (error) {
    console.error('Backend availability check failed:', error);
    return false;
  }
};
