import "./Cal.css";
import {useState} from "react";

const  Cal =() => {
 const [input, setInput]= useState("");
  return (
    
      <div className="Cal">
      <div className="a">
        <input id="anu" type="text" value={input} readOnly/>
        <div className="but">
        <button className="g" onClick={() => setInput("")}>AC</button>
        <button className="g" onClick={() => setInput ("+-/")}> +-/</button>
        <button className="g" onClick={() => setInput ("%")}> % </button>
        <button className="o" onClick={() => setInput("/")}> / </button>
        <button className="b" onClick={() => setInput(input + 7)}>7</button>
        <button className="b" onClick={() => setInput(input + 8)}>8</button>
        <button className="b" onClick={() => setInput(input + 9)}>9</button>
        <button className="o" onClick={() => setInput(input + x)}>x</button>
        <button className="b" onClick={() => setInput(input + 4)}>4</button>
        <button className="b" onClick={() => setInput(input + 5)}>5</button>
        <button className="b" onClick={() => setInput(input + 6)}>6</button>
        <button className="o" onClick={() => setInput(input + -1)}>-1</button>
        <button className="b" onClick={() => setInput(input + 1)}>1</button>
        <button className="b" onClick={() => setInput(input + 2)}>2</button>
        <button className="b" onClick={() => setInput(input + 3)}>3</button>
        <button className="o" onClick={() => setInput(input + "+")}>+</button>
        <button className="g" onClick={() => setInput(input + sc)}>sc</button>
        <button className="g" onClick={() => setInput(input + 0)}>0</button>
        <button className="g" onClick={() => setInput(input + "." )}>.</button>
        <button className="g" onClick={() => setInput(input + "=")}> =</button>
      </div>
      </div>
      </div>
  );
};


export default Cal;
