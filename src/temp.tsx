import {RollResults, StringifyPool} from "./DiceLogic.ts";
import {ConnectionState} from "./ConnectionState.tsx";
import {Messages} from "./Messages.tsx";

//##region App
function App() {
    const [results, setResults] = useState<RollResults>();
    const [history, setHistory] = useState<RollResults[]>([]);
    const [showHistory, setShowHistory] = useState<boolean>(true);

    // const prevHistory = history.slice(1).map(value =>{return value})
    const placeHolderRoomName: string = "PlaceHolderRoomName"


    function AppContents(roomName: string) : JSX.Element {

        // useChannel(roomName, (message) =>{
        //     setMessages((prevMessages) => [...prevMessages, message]);
        // });

        //placeholder name - my-first-channel
        const {publish} = useChannel(roomName, (message)=>{
            setMessage((prevMessages) => [...prevMessages, message]);
        });


        function updateResults(newResults: RollResults) {
            console.log("received roll, old results were " + results + " new is " +newResults);
            if(newResults !== undefined){
                [ommitted]
                //why does it need to string?
                publish(roomName.toString(), "clicked").catch((err) => {
                    console.error("error publishing message: ", err);
                });


            } else {
                throw new Error("newResult was undefined");
            }
        }



        return(
            <>
                <div className='flex flex-col w-[900px] h-full border-1 border-blue-500 rounded-lg overflow-hidden mx-auto font-sans'>
                    <div className='flex flex-row w-full rounded-lg overflow-hidden mx-auto font-sans'>
                        <div className='flex-1 bg-gray-100 text-center p-4'>
                            <h2 className='text-lg font-semibold text-blue-500'>
                                Ably Pub/Sub React
                            </h2>
                            <ConnectionState/>
                        </div>
                    </div>

                    <div className='flex flex-1 flex-row justify-evenly'>
                        <div className='flex flex-col bg-white w-3/4 rounded-lg overflow-hidden mx-auto font-sans'>
                            <Messages />
                        </div>
                    </div>
                </div>


                <div className="App">
                    <div className="header">
                        [ommitted]

                    </div>
                    <div className="main">
                        [ommitted]


                    </div>
                </div>
            </>
        )
    }


    return (
        <>
            <ChannelProvider channelName={"PlaceHolderRoomName"}>
                <AppContents roomName={"PlaceHolderRoomName"} />
            </ChannelProvider>
        </>
    );

}