// urlConfig.ts
// Dynamic URL configuration based on current hostname

interface AuthConfig {
  login: string;
  free_trial: string;
  forgotPassword: string;
}

interface ApiConfig {
  users: string;
  projects: string;
}

interface UrlConfig {
  auth: AuthConfig;
  api: ApiConfig;
}

const getUrlConfig = (): UrlConfig => {
  const hostname = window.location.hostname;
  
  // Base URL for API endpoints
  const baseUrl = `https://app.${hostname}`;
  
  // For development environments, you might want to hardcode a specific port
  // const baseUrl = hostname === 'localhost' ? `http://localhost:5173` : `https://${hostname}`;
  
  return {
    auth: {
      login: `${baseUrl}/auth/login`,
      free_trial: `${baseUrl}/auth/signup`,
      forgotPassword: `${baseUrl}/auth/forgot-password`,
    },
    api: {
      users: `${baseUrl}/api/users`,
      projects: `${baseUrl}/api/projects`,
      // Add other API endpoints here
    },
    // Add any other URL categories you need
  };
};

export default getUrlConfig;