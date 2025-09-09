import {
  CognitoUserPool,
  CognitoUser,
  AuthenticationDetails,
} from "amazon-cognito-identity-js";

const poolData = {
  UserPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID as string,
  ClientId: import.meta.env.VITE_COGNITO_APP_CLIENT_ID as string,
};

export const userPool = new CognitoUserPool(poolData);

export function signUp(email: string, password: string) {
  return new Promise((resolve, reject) => {
    userPool.signUp(email, password, [], [], (err, res) => {
      if (err) return reject(err);
      resolve(res);
    });
  });
}

export function signIn(email: string, password: string) {
  const user = new CognitoUser({ Username: email, Pool: userPool });
  const authDetails = new AuthenticationDetails({ Username: email, Password: password });

  return new Promise((resolve, reject) => {
    user.authenticateUser(authDetails, {
      onSuccess: (session) => resolve(session),
      onFailure: (err) => reject(err),
      newPasswordRequired: (userAttrs) => resolve({ newPasswordRequired: true, userAttrs }),
    });
  });
}

export function signOut(email: string) {
  const user = new CognitoUser({ Username: email, Pool: userPool });
  user.signOut();
}
