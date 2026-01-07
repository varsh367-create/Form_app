import { useState, useContext } from "react";
import { Alert } from "react-native";
import AuthContent from "../Auth/AuthContent";
import LoadingOverlay from "../UI/LoadingOverlay";
import { AuthContext } from '../store/auth-context';
import { login } from '../util/auth';

function LoginScreen() {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const authCtx = useContext(AuthContext);

  async function loginHandler({ email, password }) {
    setIsAuthenticating(true);
    try {
      // Get user data from your login method
      const token = await login(email, password);
      
      // On successful login, update the auth context with the token
      authCtx.authenticate(token);
      
    } catch (error) {
      Alert.alert('Authentication failed!',
        'Could not log you in. Please check your credentials and try again later.'
      ); 
    }

    setIsAuthenticating(false);
  }

  if (isAuthenticating) {
    return <LoadingOverlay message="Logging you in..." />;
  }

  return <AuthContent isLogin onAuthenticate={loginHandler} />;
}

export default LoginScreen;
