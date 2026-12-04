import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
// src/main.tsx
//ably imports
import { createClient } from '@ably/pubsub-device';
import { PubSubClientProvider } from '@ably/pubsub-device/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';


const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

// Create your Ably Pub/Sub client
const pubSubDeviceClient = createClient({
    key: import.meta.env.VITE_ABLY_API_KEY,
    clientId: 'my-first-client',
});


root.render(
  <React.StrictMode>
      <PubSubClientProvider client={pubSubDeviceClient}>

        <App />
      </PubSubClientProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
