
// React hooks are exported from the '@ably/pubsub-device/react' path of the '@ably/pubsub-device' package.
import { usePubSubClient, useConnectionStateListener } from '@ably/pubsub-device/react';
import { useState } from 'react';

export function ConnectionState(): React.JSX.Element {
    //this component displays the current connection state

    //the usePubSubClient hook returns the Ably Pub/Sub client instance provided
    // ...by the PubSubClientProvider
    const client = usePubSubClient();
    const [connectionState, setConnectionState] = useState(client.connection.state);

    //useConnectionStateListener hook listens for changes in connection state
    useConnectionStateListener((stateChange) => {
        SetConnectionState(stateChange.current);
    });

    return (
        <div className='mt-4 text-center h-full'>
            <p>Connection: {connectionState}!</p>
        </div>
    );


}