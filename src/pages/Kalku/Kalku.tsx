import { useState } from "react";
import "./Kal.scss";

export default function Calku() {
  const [One, setOne] = useState("");
  const [Two, setTwo] = useState("");
  const [Znak, setZnak] = useState("");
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
      const no = Number(One) + Number(Two);
      setresult(String(no));
    }
    function clear() {
      setOne("");
      setTwo("");
      setresult("");
      setZnak("");
    }

    return (


      <div className="logic-kal">
        <input type="text" placeholder="Первое число" value={One} onChange={(e) => setOne(e.target.value)} />
        <input type="text" placeholder="Второе число" value={Two} onChange={(e) => setTwo(e.target.value)} />
        <input type="text" value={result} readOnly />
        <div className="logic-kal-buttons">
          <button onClick={or}>И</button>
          <button onClick={and}>ИЛИ</button>
          <button onClick={dont}>НЕ</button>
         
          <button onClick={clear}>AC</button>
        </div>
      </div>
    );
  }

