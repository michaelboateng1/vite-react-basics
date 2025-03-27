import { useState } from "react";

const Counter = () => {
  const [number, setNumber] = useState(0);

  const hundleNumber = () => {
    setTimeout(() => {
      setNumber((prevNumber) => prevNumber + 1);
    }, 1000);
  };
  return (
    <div className="container">
      <h1>You clicked me {number} times</h1>
      <button className="btn" onClick={hundleNumber}>
        click me
      </button>
    </div>
  );
};

export default Counter;
