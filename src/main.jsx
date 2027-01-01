
import React from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider } from 'react-oidc-context';
import App from './App.jsx';
import './styles.css';

const cognitoAuthConfig = {
  authority: 'https://cognito-idp.us-east-2.amazonaws.com/us-east-2_CvIfxfgzi',
  client_id: '7e59btmqqpt7b5la3vh2vhj9ts',
  redirect_uri: 'https://bayline-rp.com',
  response_type: 'code',
  scope: 'openid email phone',
};

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider {...cognitoAuthConfig}>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
