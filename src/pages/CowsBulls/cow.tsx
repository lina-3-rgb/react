
import { useState } from "react";


const CowsBulls = () => {
    const [a, setA] = useState(String(Math.floor(Math.random() * 10)));
    const [b, setB] = useState(String(Math.floor(Math.random() * 10)));
    const [c, setC] = useState(String(Math.floor(Math.random() * 10)));
    const [d, setD] = useState(String(Math.floor(Math.random() * 10)));


    const [text, setText] = useState("");


    const [cows, setCows] = useState(0);
    const [bulls, setBulls] = useState(0);


    const [g1, setG1] = useState("");
    const [g2, setG2] = useState("");
    const [g3, setG3] = useState("");
    const [g4, setG4] = useState("");


    const addCowsBulls = (result: { cows: number; bulls: number }) => {
        setText("");
        let cows = result.cows;
        let bulls = result.bulls;


        if (g1 === a) {
            bulls++;
        } else {
            if (g1 === b) {
                cows++;
            }


            if (g1 === c) {
                cows++;
            }


            if (g1 === d) {
                cows++;
            }
        }


        if (g2 === b) {
            bulls++;
        } else {
            if (g2 === a) {
                cows++;
            }


            if (g2 === c) {
                cows++;
            }


            if (g2 === d) {
                cows++;
            }
        }


        if (g3 === c) {
            bulls++;
        } else {
            if (g3 === b) {
                cows++;
            }


            if (g3 === a) {
                cows++;
            }


            if (g3 === d) {
                cows++;
            }
        }


        if (g4 === d) {
            bulls++;
        } else {
            if (g4 === b) {
                cows++;
            }


            if (g4 === c) {
                cows++;
            }


            if (g4 === a) {
                cows++;
            }
        }


        return {
            cows: cows,
            bulls: bulls,
        };
    };


    const check = () => {
        if (g1 === g2 || g1 === g3 || g1 === g4 ||
            g2 === g3 || g2 === g4 || g3 === g4) {
            alert("цифры повторяются, напиши новые :)");
            return;
        }


        let result = {
            cows: 0,
            bulls: 0,
        };


        result = addCowsBulls(result);


        setCows(result.cows);
        setBulls(result.bulls);


        if (result.bulls === 4) {
            setText("Вы победили!");


            setA(String(Math.floor(Math.random() * 10)));
            setB(String(Math.floor(Math.random() * 10)));
            setC(String(Math.floor(Math.random() * 10)));
            setD(String(Math.floor(Math.random() * 10)));


            setCows(0);
            setBulls(0);
        }
    };


    return (
        <div>
            <div>
                {a}{b}{c}{d}
            </div>


            <div>
                <input
                    type="text"
                    maxLength={1}
                    name="a"
                    value={g1}
                    onChange={(e) => setG1(e.target.value)}
                />


                <input
                    type="text"
                    maxLength={1}
                    name="b"
                    value={g2}
                    onChange={(e) => setG2(e.target.value)}
                />


                <input
                    type="text"
                    maxLength={1}
                    name="c"
                    value={g3}
                    onChange={(e) => setG3(e.target.value)}
                />


                <input
                    type="text"
                    maxLength={1}
                    name="d"
                    value={g4}
                    onChange={(e) => setG4(e.target.value)}
                />


                <button onClick={check}>Проверить</button>
            </div>


            <div>
                <div>{cows} Коров</div>
                <div>{bulls} Быков</div>

                
                <div>{text}</div>
            </div>
        </div>
    );
};


export default CowsBulls;

