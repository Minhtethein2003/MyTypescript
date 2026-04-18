import React, { useState } from "react";
import "./App.css";
import potato from "./assets/potato fried.jpg";
import hanbuger from "./assets/hanbuger.jpg";




export default function Travel() {
    const date:Date = new Date();
    const hours:number = date.getHours();
    const minutes:number = date.getMinutes();
    const seconds:number =date.getSeconds();
    const time:string = `${hours}:${minutes}:${seconds}`;

    const [times, setTimes] = useState<string>(time);
    const [count, setCount] = useState<number>(0);
    const [count2, setCount2] = useState<number>(0);

    const prices:number[] = [3.99, 5.99];
    
    return (
        <div>
           <h1 className="text" >{time}</h1>
           <button onClick={()=>setTimes(`${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}`)} className="button">Refresh Time</button>
           <picture>
                <img src={potato} alt="Potato" className="size-50" />
                <p className="text-center">Potato fried</p><br />
                <p>Price: $3.99</p>
                <div className="button-con">
                <button onClick={() => setCount(count + 1)} className="button-minus">
                    +
                </button>
                <h1 className="text">{count}</h1>
                <button onClick={() => setCount(count - 1)} className="button-minus">
                    -
                </button>
                </div>
                <button onClick={() => window.alert("Potato fried: " + count + " - Total: $" + (count * prices[0]).toFixed(2))} className="button">ADD</button>
           </picture>
           <picture>
                <img src={hanbuger} alt="Hanburger" className="size-50" />
                <p className="text-center">Hanburger</p><br />
                <p>Price: $5.99</p>
                <div className="button-con">
                <button onClick={() => setCount2(count2 + 1)} className="button-minus">
                    +
                </button>
                <h1 className="text">{count2}</h1>
                <button onClick={() => setCount2(count2 - 1)} className="button-minus">
                    -
                </button>
                </div>
                <button onClick={() => window.alert("Hanburger: " + count2 + " - Total: $" + (count2 * prices[1]).toFixed(2))} className="button">ADD</button>
           </picture>
        </div>
    )
}