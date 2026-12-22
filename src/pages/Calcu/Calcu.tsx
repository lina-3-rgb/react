import { useState } from "react";


export default function Calku() {
  const [One, setOne] = useState("");
  const [Two, setTwo] = useState("");
  const [result, setresult] = useState("");
  

    const or = () => {
      const ymn = Number(One) * Number(Two);
      setresult(String(ymn));

    }
    const and = () => {
      const plus = Number(One) + Number(Two);
      setresult(String(plus));
    }

    const dont = () => {
      const no = Number(One) - Number(Two);
      setresult(String(no));
    }

    const divide = () => {
      const d = Number(One) - Number(Two);
      setresult(String(d));
    }
    function clear() {
      setOne("");
      setTwo("");
      setresult("");
      
    }

    return (


      <div className="logic-kal">
        <input type="text" placeholder="Первое число" value={One} onChange={(e) => setOne(e.target.value)} />
        <input type="text" placeholder="Второе число" value={Two} onChange={(e) => setTwo(e.target.value)} />
        <input type="text" value={result} readOnly />
        <div className="logic-kal-buttons">
          <button onClick={or}>*</button>
          <button onClick={and}>+</button>
          <button onClick={dont}>-</button>
           <button onClick={divide}>:</button>
         
          <button onClick={clear}>AC</button>
        </div>
      </div>
    );
  }

