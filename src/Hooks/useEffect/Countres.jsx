import { useState, useEffect } from "react";

const Counters = () => {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(5);

  useEffect(() => {
    setNumber(number + 1);
  }, [count]);

  return (
    <>
      <div className="container">
        <h1>useEffect: {number}</h1>
        <h2>useState: {count}</h2>
      </div>
      <button className="btn" onClick={() => setCount(count + 1)} style={{ margin: "5em auto", display: "block" }}>
        Increament +
      </button>
    </>
  );
};

export default Counters;
