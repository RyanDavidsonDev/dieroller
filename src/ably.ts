// main.tsx
import { createClient } from '@ably/pubsub-device';
import { createChatClient, LogLevel } from '@ably/chat';
import { ChatClientProvider } from '@ably/chat/react';
import { PubSubClientProvider } from '@ably/pubsub-device/react';
import App from './App'; // Your main app component

// Create your Ably Realtime client and ChatClient instances:
const pubsubDeviceClient = createClient({
    key: import.meta.env.VITE_ABLY_API_KEY,
    clientId: 'my-first-client',
});

const chatClient:  = createChatClient(pubsubDeviceClient, {
    logLevel: LogLevel.Info,
});
