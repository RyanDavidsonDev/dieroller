
import type { Message } from '@ably/pubsub-device';
import { useState } from 'react';
import { useChannel } from '@ably/pubsub-device/react';

function MessageView({ message }: { message: Message }) {
    // Displays an individual message
    const isMine = message.clientId === 'my-first-client';
    return (
        <p
            className={`py-1 px-2 shadow-sm ${
                isMine ? 'bg-green-100 text-gray-800' : 'bg-blue-50 text-gray-800'
            }`}
        >
            {message.data}
        </p>
    );
}

export function Messages() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState('');

    useChannel('PlaceHolderRoomName', (message) =>{
        setMessages((prevMessages) => [...prevMessages, message]);
    });

    //placeholder name - my-first-channel
    const {publish} = useChannel('PlaceHolderRoomName', (message)=>{
        setMessage((prevMessages) => [...prevMessages, message]);
    });

    const HandleMessagePublish = () => {
        if(!inputValue.trim()) return;//filter whitespace messages?
        publish('PlaceHolderRoomName', inputValue.trim()).catch((err) => {
            console.error("error publishing message: ", err);
        });

    };

    return (
        <div className='flex flex-col w-full h-[100px] item-left rounded-lg overflow-hidden mx-auto font-sans'>
            <div className='flex-1 p-4 overflow-y-auto space-y-2'>
                {messages?.map((msg: Message) =>(
                    <MessageView key={msg.id} message={msg}/>
                ))}
            </div>

            <div className='flex items-center px-2 mt-auto mb-2'>
                <div className='flex items-center px-2 mt-auto mb-2'>
                    <input
                        type='text'
                        placeholder='Type your message...'
                        className='flex-1 p-2 border border-gray-400 rounded outline-none bg-white'
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                HandleMessagePublish();
                            }
                        }}
                    />
                    <button
                        className='bg-blue-500 text-white px-4 ml-2 h-10 flex items-center justify-center rounded hover:bg-blue-600 transition-colors'
                        onClick={HandleMessagePublish}
                    >
                        Publish
                    </button>
                </div>
            </div>
        </div>
    );
}