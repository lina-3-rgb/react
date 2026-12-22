import { useState } from "react";
import "./Kal.scss";

export default function Kalku() {
  const [One, setOne] = useState("");
  const [Two, setTwo] = useState("");
  const [Znak, setZnak] = useState("");
  const [result, setresult] = useState("");

  function calculator() {
    if (Znak === "") {
      setresult("");
      return;
    }

    let proverka = false;

    if (One === "0") {
      proverka = true;
    }

    if (One === "1") {
      proverka = true;
    }

    if (proverka === false) {
      setresult("");
      return;
    }

    if (Znak === "НЕ") {
      if (One === "0") {
        setresult("1");
      } else {
        setresult("0");
      }
      return;
    }

    if (Two !== "0" && Two !== "1") {
      setresult("");
      return;
    }

    if (Znak === "И") {
      if (One === "1") {
        if (Two === "1") {
          setresult("1");
        } else {
          setresult("0");
        }
      } else {
        setresult("0");
      }
      return;
    }

    if (Znak === "ИЛИ") {
      if (One === "1") {
        setresult("1");
      } else {
        if (Two === "1") {
          setresult("1");
        } else {
          setresult("0");
        }
      }
    }
  }

  function clear() {
    setOne("");
    setTwo("");
    setZnak("");
    setresult("");
  }

  return (
    <div className="logic-kal">
      <label>
        Первое число
        <input
          inputMode="numeric"
          value={One}
          onChange={(event) => setOne(event.target.value)}
        />
      </label>

      <label>
        Второе число
        <input
          inputMode="numeric"
          value={Two}
          disabled={Znak === "НЕ"}
          onChange={(event) => setTwo(event.target.value)}
        />
      </label>

      <div className="logic-kal-buttons">
        <button type="button" onClick={() => setZnak("И")}>
          И
        </button>
        <button type="button" onClick={() => setZnak("ИЛИ")}>
          ИЛИ
        </button>
        <button type="button" onClick={() => setZnak("НЕ")}>
          НЕ
        </button>
        <button type="button" onClick={calculator}>
          =
        </button>
        <button type="button" onClick={clear}>
          AC
        </button>
      </div>

      <p>Выбранное действие: {Znak}</p>
      <p className="logic-kal-result">Результат: {result}</p>
    </div>
  );
}