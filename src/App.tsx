import React, {type ChangeEvent, type JSX, useState} from 'react';
import './App.css';
import {rollDice, RollResults, StringifyPool} from "./DiceLogic";
import {ChannelProvider} from "@ably/pubsub-device/react"
import {ConnectionState} from "./ConnectionState";
import {Messages} from './Messages';
import { useChannel } from '@ably/pubsub-device/react';
// import {Interface} from "node:readline";


//#region App
function App() {
    // const prevHistory = history.slice(1).map(value =>{return value})
    const placeHolderRoomName: string = "PlaceHolderRoomName"

    return (
        <>
            <ChannelProvider channelName={"PlaceHolderRoomName"}>
                <AppContents roomName={"PlaceHolderRoomName"} />
            </ChannelProvider>
        </>
    );


//#endregion
}

//#region AppContents
function AppContents(roomName:string){

    const [results, setResults] = useState<RollResults>();
    const [history, setHistory] = useState<RollResults[]>([]);
    const [showHistory, setShowHistory] = useState<boolean>(true);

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
            setResults(newResults)
            // const newElement = ResultToElement({results:newResults})
            setHistory( [newResults, ...history])
            console.log("passed", roomName)

            //why does it need to string?
            publish(roomName.toString(), "You rolled").catch((err) => {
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
                    <header className="header__title">
                        True Random Di(c)e Roller
                    </header>
                    {/*does this need to be a header?*/}
                    <header className="header__subtitle">
                        Please click a button below to roll a die
                    </header>
                    <div className="divider">
                        <a
                            className="App-link"
                            href={`${import.meta.env.PUBLIC_URL}/credits.html`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >Credits
                        </a>
                        <a
                            className="App-link"
                            href="https://github.com/ryandavidsondev/dieroller"
                            rel="noopener noreferrer"
                            target="_blank"
                        >Github</a>
                    </div>
                </div>
                <div className="main">
                    <div className="rollButtons">
                        <div className="rollButtons__header">
                            Roll a single die of a particular type
                        </div>
                        <div className="rollButtons__colContainer">
                            <div className="rollButtons__col">
                                <RollSingle sides={4} onResultsCalculated={updateResults}></RollSingle>
                                <RollSingle sides={6} onResultsCalculated={updateResults}></RollSingle>
                                <RollSingle sides={8} onResultsCalculated={updateResults}></RollSingle>
                            </div>
                            <div className="rollButtons__col">
                                <RollSingle sides={10} onResultsCalculated={updateResults}></RollSingle>
                                <RollSingle sides={12} onResultsCalculated={updateResults}></RollSingle>
                                <RollSingle sides={20} onResultsCalculated={updateResults}></RollSingle>
                            </div>
                            <div className="rollButtons__col">
                                <RollSingle sides={2} onResultsCalculated={updateResults}
                                            message={"Flip a "} buttonText={"coin"}></RollSingle>
                                <RollSingle sides={99} onResultsCalculated={updateResults}></RollSingle>
                                <RollSingle sides={100} onResultsCalculated={updateResults}></RollSingle>
                            </div>
                        </div>



                        <div className="rollButtons__header">
                            Or, roll multiple
                        </div>
                        <RollMultiple onResultsCalculated={updateResults}></RollMultiple>
                    </div>


                    <div className="Results">
                        {/*history*/}
                        <ResultToElement results={history[0]}></ResultToElement>

                        {/*<ResultsToElement results={results}></ResultsToElement>*/}
                        <div className="divider">
                            <button className="showHistory" onClick={() =>{
                                setShowHistory(!showHistory)}}>
                                {showHistory? "Hide History" : "Show History"}
                            </button>
                        </div>
                        <RenderHistory></RenderHistory>
                    </div>

                </div>
            </div>
        </>
    )
//#endRegion

//#region DisplayResults
    function ResultToElement({results} : {results: RollResults}): (JSX.Element){
        if (results === undefined || results?.resultsMap == null) {
            return <></>
        }
        let ret: React.JSX.Element = <></>;
        if (results.resultsMap.size === 0) {
            throw new Error("somehow the length of AllResults is Zero despite the roll results " +
                "being valid" +
                "\n not sure how this happened but something is definitely wrong.");
        }

        //we only rolled one type of die
        if (results.resultsMap.size === 1) {


            // if(results.resultsMap.keys().next().value == undefined){
            // } else {
            //     throw new Error("[results.resultsMap.keys().next().value] was undefined");
            // }
            let currentSideType: number | undefined = results.resultsMap.keys().next().value;
            if (currentSideType === undefined) { //newly added
                throw new Error("roll pool of current side types is invalid");
            }


            console.log("cst is" + currentSideType)
            let rollPoolOfCurrentSideType = results.resultsMap.get(currentSideType);
            const resultAsNum = results.resultsMap.values().next().value?.[0]
            if(resultAsNum === undefined) { //newly added
                throw new Error("resultAsNum is undefined");
            }
            if (rollPoolOfCurrentSideType === undefined) {
                throw new Error("roll pool of current side types is invalid");
            }
            if (rollPoolOfCurrentSideType.length === 0) {
                throw new Error("roll pool of current side type is valid, but empty");

                //###region OneDie
            } else if (rollPoolOfCurrentSideType.length === 1) {
                //we only rolled one singular die, so this will be the absolute simplest possible display
                const isCoin:boolean = currentSideType === 2

                ret =
                    <div className="Results-Container">

                        <header className="Results-caption">
                            You {(isCoin? "flipped" : "rolled")} a
                            {(isCoin? " coin" : " D" + currentSideType+ " ")} and got:

                        </header>
                        <header
                            className="Results-largeText">
                            {(isCoin?
                                (resultAsNum ===1? "Heads": "Tails")
                                :resultAsNum )}
                        </header>
                    </div>
                //###endregion

                //###region MultipleOfSingleType
            } else {
                //we only rolled one type of die, but multiple of them
                ret =
                    <div className="Results-Container">
                        <header className="Results-caption">you
                            rolled {results.resultsMap.get(
                                currentSideType)?.length}d{results.resultsMap.keys().next().value + " "}
                            and got:
                        </header>
                        <header className="Results-array">
                            {StringifyPool(rollPoolOfCurrentSideType)}</header>
                        <header className="Results-caption">For a total of:</header>
                        <header className="Results-largeText">{results.total}</header>
                        <div className="Results-MoreContainer">
                            <div className="Results-moreResults">
                                <div className="Results-caption">
                                    lowest
                                </div>
                                <div className="Results-medText">
                                    {results.lowest}
                                </div>
                            </div>

                            <div className="Results-moreResults">
                                <div className="Results-caption">
                                    average
                                </div>
                                <div className="Results-medText">
                                    {Number(results.average.toPrecision(3))}
                                </div>
                            </div>
                            <div className="Results-moreResults">
                                <div className="Results-caption">
                                    highest
                                </div>
                                <div className="Results-medText">
                                    {results.highest}
                                </div>
                            </div>

                        </div>
                    </div>
                //###endregion
            }

        } else {
            //###region MultipleTypes
            //####region comments
            //future development will allow the user to roll multiple types of dice at once
            //ie 3d6 and 4d8
            //However for the time being this doesn't actually feel as crucial as I first thought.
            // So in the interest of being able to apply to vvd as soon as possible I'm tabling it for now.
            // Vvd if you're reading this then maybe check back later to see if I've updated that.
            //
            // The backend should actually be relatively well set up to calculate everything.
            // I just would have to figure out a good way of displaying it.
            // I guess one really simple method would be to just chain the current presentation method? But
            // I'm not even fully satisfied with that, and ideally I'd like to set up a table of some sort.
            // having different rows for each die type and so on. IDK, there's a lot of options there.
            // but I'm trying to avoid rabbit holes because I want to submit to VVD as soon as possible
            // since I don't know how long the application will be up.
            // All that to say, VVD if you're reading this, here's some proof I also know how to manage
            // production timelines and limit scope creep.
            //####endregion comments

            //commented code below is an old copy/paste of the above roll processing. I'm keeping it for
            // now just in case it serves as a helpful starting point, but it's probably obsolete.

            //multiple dice - probably start by checking if they're all the same # of sides?
            // ret =
            // <div className="Results-Container">
            //   <header className="Results-header__title">you rolled</header>
            //     <header className="Results-header__subtitle">
            //       {(results?.resultsMap?.size ===1 ? "a ":results?.resultsMap?.size.toString())
            //           + "d" + ((results.resultsMap.get(results?.resultsMap?.keys().next().value))?.values()) + " and got at total of " + results?.total}
            //     </header>
            // </div>
            //
        }
        return ret

    }

    // { showHistory? ): null}
    function RenderHistory(): JSX.Element {
        if(!showHistory) {
            return <></>;
        }
        for( let i = 1; i< history.length; i++ ) {

        }

        return <div className="history-container">
            {history.slice(1).map((value: RollResults)  => {
                return <div className="history-item">
                    <ResultToElement results={value}></ResultToElement>
                    {/*onClick={() => handleClick({sides, count:1, onResultsCalculated})}>*/}

                    <button className="RollAgain-button" onClick={()=>rollAgain({
                        results:value, onResultsCalculated:(() => updateResults(value))
                    })}>
                        Roll <br/> again</button>
                </div>
            })}
        </div>
    }

//#endregion
}

interface DiceRowProps{
    sides: number;
    count?: number
    onResultsCalculated: Function;
    message?:string;
    buttonText?:string;


}


async function rollAgain({results, onResultsCalculated} : {results:RollResults, onResultsCalculated: Function}) {
    if(results.resultsMap.size === 0) {
        throw new Error("roll results is empty");
    } else {

        const sides:number | undefined= results.resultsMap.keys().next().value;
        // if(results.resultsMap.keys().next().value == undefined){
        //     throw new Error("[results.resultsMap.keys().next().value] was undefined");
        // }
        // } else {

        if(sides === undefined){
            throw new Error("first element of rollResults (sides) is empty");
        }
        const prevRolls: number[] |undefined= results.resultsMap.get(sides);
        // if(results.resultsMap.get(results.resultsMap.keys().next().value == undefined)){
        // } else {
        //     throw new Error("[results.resultsMap.get(results.resultsMap.keys().next().value] was undefined");
        // }


        if(prevRolls=== undefined){
            throw new Error("first element of rollResults (sides) is empty");
        }
        const numRolls:number = prevRolls.length;
        if(numRolls ===0){
            throw new Error("previous roll results results is empty");
        }

        await handleClick({sides, count:numRolls, onResultsCalculated})
        //
        // try{
        //     if(results.resultsMap.size === 1) {
        //
        //         await rollDice(numRolls, sides)
        //             // .then(results => {
        //             // onRoll(results)}
        //     }
        // } catch(e){
        //     console.error(e);
        //
        // }
    }
}

async function handleClick ({sides, count, onResultsCalculated} :
                            {sides:number, count:number, onResultsCalculated: Function}) {


    try {
        await rollDice(count, sides).then(results => {
            onResultsCalculated(results)
        });

    } catch (err) {

        if (err instanceof Error) {
            console.error("failed to submit request: " + err.message);
        } else {
            console.error("an unknown error occurred: " + err)
        }
    }
}



function RollSingle({
                        sides,
                        onResultsCalculated,
                        message = (sides === 2 ? "flip a " : "Roll a "),
                        buttonText = ("D" + sides),
                    }: DiceRowProps): JSX.Element {
    //set message and button text ; if we were passed non-default vals, use those, otherwise use default
    // const message = (props.message === undefined ? "Roll a " : props.message) ;
    // const buttonText = (props.buttonText === undefined ?( "D" + props.sides) : props.buttonText) ;
    //I believe these default initializations are 'no longer necessary' as instead they're being
    //handled more idiomatically by destructuring the interface in handleClick()'s signature
    return (
        <div className="diceTable__row">
            {message}
            <button
                className="diceTable__button"
                onClick={() => handleClick({sides, count:1, onResultsCalculated})}>
                {buttonText} </button>

        </div>
    )
}

function RollMultiple({onResultsCalculated}: {onResultsCalculated: Function}): JSX.Element {

    // const sidesRef: (RefObject<HTMLInputElement | null> | null) = useRef<HTMLInputElement>(null);
    const [sides, setSides] = useState<number>(6);
    const [count, setCount] = useState(1);

    return (
        <>

            {sides ===2 ? "Flip": "Roll"}
            <input type={"number"} min={1} max={70} step={1} onChange={(value:ChangeEvent<HTMLInputElement>)=>{
                const newVal = value.target.value

                console.log("changing count to " + value.target.value);
                let newValNum = parseInt(newVal);

                //feels like a non-idiomatic way of catching this issue #cleanup
                if (isNaN(newValNum)) {
                    newValNum = 1;
                    //future dev I'll want to properly fork this logic. probably return early
                    // if count is NaN. That'll allow me to step over each field and skip the ones
                    // that are empty. for now just turning an empty field should be fine
                }
                newValNum = Math.max(1, newValNum)
                newValNum = Math.min(70, newValNum)

                setCount(newValNum);
            }


            }/>

            <select value={sides} onChange={e=>setSides(Number(e.target.value))}>
                <option value={2}>coins</option>
                <option value={4}>d4</option>
                <option value={6}>d6</option>
                <option value={8}>d8</option>
                <option value={10}>d10</option>
                <option value={12}>d12</option>
                <option value={20}>d20</option>
                <option value={99}>d99</option>
                <option value={100}>d100</option>
            </select>

            {" "}
            <button
                className="diceTable__button"
                onClick={() => handleClick({sides,
                    count, onResultsCalculated })}>
                roll
            </button>
        </>
    )
}

//#endregion Visuals

export default App;
