import { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(10);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => {
      setSeconds(s => {
        if (s <= 1) {
          clearInterval(id);
          setRunning(false);
          return 0;
        }
        return s - 1;


        
      });
    }, 1000);

    return () => clearInterval(id);
  }, [running]);

  return (
    <div>
      <h1>{seconds}</h1>
      <button onClick={() => setRunning(true)}>Старт</button>
      <button onClick={() => setRunning(false)}>Пауза</button>
      <button onClick={() => { setRunning(false); setSeconds(10); }}>
        Сброс
      </button>
    </div>
  );
}
export default Timer;