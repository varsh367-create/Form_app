import { createContext, useState } from 'react';

// Create the context with default values
export const AuthContext = createContext({
  token: '',
  isAuthenticated: false,
  authenticate: () => {},
  logout: () => {}
});

function AuthContextProvider({ children }) {
  const [authToken, setAuthToken] = useState(null); // Initialize with null
  
  // Authenticate function to set the token
  function authenticate(token) {
    setAuthToken(token); // Set the token when user logs in
  }

  // Logout function to clear the token
  function logout() {
    setAuthToken(null); // Clear the token on logout
  }

  // Context value
  const value = {
    token: authToken,
    isAuthenticated: !!authToken, // Boolean to check if the user is authenticated
    authenticate: authenticate, // Function to authenticate the user
    logout: logout // Function to log the user out
  };

  // Return the context provider with children
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContextProvider;
