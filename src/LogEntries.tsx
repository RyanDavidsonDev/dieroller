
import type { Message } from '@ably/pubsub-device';
import { useState } from 'react';
import { useChannel } from '@ably/pubsub-device/react';
import type {RollResults} from "./DiceLogic.ts";

function MessageView({ entry }: {entry: LogEntry }) {
    // Displays an individual message
    const isMine = entry.id === 'my-first-client';
    return (
        <p
            className={`py-1 px-2 shadow-sm ${
                isMine ? 'bg-green-100 text-gray-800' : 'bg-blue-50 text-gray-800'
            }`}
        >
            {entry.text}
        </p>
    );
}



type LogEntry =
    | { kind: 'chat'; id: string ; player: string; text: string ; timestamp: number}
    | { kind: 'roll'; id: string ; player: string; resultsArray: [number, [number]][]; total:number; highest:number; lowest:number; average: number ; timestamp: number}

export function LogEntries({roomName}:{roomName:string}) {
    const [entries, setEntries] = useState<LogEntry[]>([]);
    const [inputValue, setInputValue] = useState('');


    // useChannel('PlaceHolderRoomName',
    //     (message) =>{
    //     setMessages((prevMessages) => [...prevMessages, message]);
    // });

    function messageToLogEntry(message:Message): LogEntry | null {
        if( message.id ===undefined){
            throw new Error("message ID is undefined for message " +JSON.stringify(message));
        }

        if( message.clientId ===undefined){
            throw new Error("clientID is undefined for message " +JSON.stringify(message));
        }

        if( message.timestamp ===undefined){
            throw new Error("timestamp is undefined for message " +JSON.stringify(message));
        }

        switch(message.name) {

            case "chat":
                return {
                    kind: "chat",
                    id: message.id,
                    player: message.clientId,
                    text: message.data,
                    timestamp: message.timestamp
                };
    resultsArray: [number, [number]][]; total:number; highest:number; lowest:number; average: number
            case "roll":

                if(typeof message.data === "undefined"){
                    throw new Error("data is undefined for message " +JSON.stringify(message));

                }

                const myData = message.data as Record<string, unknown>
                const resArr =  myData.resultsArray
                if(!Array.isArray( resArr)){ return null; }
                if(resArr.length < 1){ return null; }
                if(resArr)
                if(resArr.every ===undefined){ return null; }
                if(typeof resArr[i][0] !== "number"){ return null; }
                if(!Array.isArray(resArr[i][1])){ return null; }
                for( let i = 0; i < resArr.length; i++){
                }

                if(typeof resArr[0][0] !== "number"){return null;}
                if(!Array.isArray(resArr[0][1])){return null;}


                return {
                    kind: "roll",
                    id: message.id,
                    player: message.clientId,
                    me
                    timestamp: message.timestamp
                };
        }

    }

    //placeholder name - my-first-channel
    const {publish} = useChannel(roomName,
        (message:Message)=>{
        const entry:LogEntry =messageToLogEntry(message);
        setEntries((prevEntries) => [...prevEntries, entry]);
    });

    // const {UseRoomPublish} = useChannel(roomName,
    //     (entry. :LogEntry)=>{}
    //     );

    const HandlePublish = () => {
        if(!inputValue.trim()) return;//filter whitespace messages?
        publish(roomName, inputValue.trim()).catch((err) => {
            console.error("error publishing message: ", err);
        });

    };

    return (
        <div className='flex flex-col w-full h-[100px] item-left rounded-lg overflow-hidden mx-auto font-sans'>
            <div className='flex-1 p-4 overflow-y-auto space-y-2'>
                {entries?.map((msg: Message) =>(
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
                                HandlePublish();
                            }
                        }}
                    />
                    <button
                        className='bg-blue-500 text-white px-4 ml-2 h-10 flex items-center justify-center rounded hover:bg-blue-600 transition-colors'
                        onClick={HandlePublish}
                    >
                        Publish
                    </button>
                </div>
            </div>
        </div>
    );
}