import { useState } from "react"; 

export default function Counter() {
    const [counter, setCounter] = useState(0);
    return <>
      <div>{counter}</div>
      <button onClick={() => setCounter(prev => prev + 1)}>increase</button>
      <button onClick={() => setCounter(prev => prev - 1)}>decrease</button>
    </>
}