import { Configuration } from '@azure/msal-browser';

export const msalConfig: Configuration = {
  auth: {
    clientId: 'YOUR_CLIENT_ID',
    authority: 'https://login.microsoftonline.com/YOUR_TENANT_ID',
    redirectUri: 'http://localhost:4200'
  },
  cache: {
    cacheLocation: 'sessionStorage'
  }
};

export const loginRequest = {
  scopes: ['openid', 'profile', 'email']
};
