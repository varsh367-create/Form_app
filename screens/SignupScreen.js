import { useState } from "react";
import AuthContent from "../Auth/AuthContent";
import { createUser } from "../util/auth";
import LoadingOverlay from "../UI/LoadingOverlay";
import { AuthContext } from "../store/auth-context";

function SignupScreen() {
    const [isAuthenticating, setIsAuthenticating] = useState(false);

    const authCtx = useContext(AuthContext);

async function signupHandler({ email, password }) {
    setIsAuthenticating(true);
    try {
        const token = await createUser(email, password);
        authCtx.authenticate(token);
     
    } catch (error) {
        console.error('Signup failed:', error.message);
        Alert.alert('Authentication Failed', error.message);
    }
    setIsAuthenticating(false);
}

    if (isAuthenticating) {
        return <LoadingOverlay message="Creating user...."/>
    }
  return <AuthContent onAuthenticate={signupHandler} />;
}

export default SignupScreen;