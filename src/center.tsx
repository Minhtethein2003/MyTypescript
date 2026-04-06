import React,{useState} from "react";
import "./Caulculator.css";


export default function Center(){
    const [input, setInput] = useState<string>("");

    const HandleClick = (value: string) => {
        setInput((prev) => prev + value);
    };
    const HandleClear = () => {
        setInput("");
    };
    const HandleCalculate = () => {
        try {
            const result = eval(input);
            setInput(String(result));
        } catch (error) {
            setInput("Error");
        }
    };
    return(
        <div className="calculator">
            <input type="text" value={input} readOnly style={{borderBottom: "2px solid black"}}/>
            <div className="buttons">
                <button onClick={HandleClear}>C</button>
                <button onClick={() => HandleClick("/")}>/</button>
                <button onClick={() => HandleClick("*")}>*</button>
                <button onClick={() => HandleClick("-")}>-</button>
                <button onClick={() => HandleClick("+")}>+</button>
                <button onClick={() => HandleClick("7")}>7</button>
                <button onClick={() => HandleClick("8")}>8</button>
                <button onClick={() => HandleClick("9")}>9</button>
                <button onClick={() => HandleClick("4")}>4</button>
                <button onClick={() => HandleClick("5")}>5</button>
                <button onClick={() => HandleClick("6")}>6</button>
                <button onClick={() => HandleClick("1")}>1</button>
                <button onClick={() => HandleClick("2")}>2</button>
                <button onClick={() => HandleClick("3")}>3</button>
                <button onClick={HandleCalculate}>=</button>
            </div>
        </div>
    )
}  