import axios from 'axios';

const API_KEY = 'AIzaSyA3SOgTs-5osY0AWyWeKIcb5Uo6sVUontk';

async function authenticate(mode, email, password) {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`;
    const response = axios.post(url, {
        email: email,
        password: password,
        returnSecureToken: true,
    });
    //const token =  response.data.idToken;

    return response.data.idToken;

    console.log(response.data);
}

export function createUser(email,password)
{
  return authenticate('signUp', email, password);
    
}

export function login(email, password) {
   return authenticate('signInWithPassword', email, password);
}
// export async function createUser(email, password) {
//     try {
//         const response = await axios.post(
//             'https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + API_KEY,
//             {
//                 email: email,
//                 password: password,
//                 returnSecureToken: true,
//             }
//         );

        // Check if the response contains the expected user data
//         console.log('User created successfully:', response.data);
//         return response.data;  // Return the response if needed for further use (e.g., storing tokens)
//     } catch (error) {
//         console.error('Error creating user:', error.response ? error.response.data : error.message);
//         throw new Error('Failed to create user. Please try again.');
//     }
// }
