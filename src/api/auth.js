// Authentication API functions
// TODO: Replace with real API calls once backend is ready

export const authAPI = {
  // Login user
  login: async (email, password) => {
    // TODO: Replace with real API call once backend is ready
    console.log('Login API call:', { email, password });
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          user: {
            id: 1,
            name: "Bob",
            email: email,
            token: "dummy_token_123"
          }
        });
      }, 1000);
    });
  },

  // Logout user
  logout: async () => {
    // TODO: Replace with real API call once backend is ready
    console.log('Logout API call');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 500);
    });
  },

  // Get current user
  getCurrentUser: async () => {
    // TODO: Replace with real API call once backend is ready
    console.log('Get current user API call');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: 1,
          name: "Bob",
          email: "bob@example.com",
          avatar: null
        });
      }, 500);
    });
  },

  // Refresh token
  refreshToken: async () => {
    // TODO: Replace with real API call once backend is ready
    console.log('Refresh token API call');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          token: "new_dummy_token_456"
        });
      }, 500);
    });
  }
};
