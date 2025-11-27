import React from "react";

const Calculator =()=>{

    const [input,SetInput] =useState("")
    return(
        <div>


            
            <div>
                <h1 onClick={console.log("Hello")}> Hello</h1>
                <input type ="text" value={input} readOnly/>
                </div>
                <div>
              
       
                </div>
            <h1>Calculator</h1>
        </div>
    );
};

export default Calculator;