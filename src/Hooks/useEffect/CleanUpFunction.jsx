import { useEffect, useState } from "react";

const CleanUpFunction = () => {
  const [clickLoc, setClickLoc] = useState(null);

  const hundleClick = (e) => {
    setClickLoc({ x: e.x, y: e.y });
  };

  useEffect(() => {
    document.addEventListener("click", hundleClick);
    // ? Logs
    console.log("Event Added");
    // Cleanup function
    return () => {
      document.removeEventListener("click", hundleClick);
      //   ? Logs
      console.log("Event Removed");
    };
  });
  return (
    <div className="container">
      <h1>Click Event</h1>
      <p>X: {clickLoc?.x || "No Clicks Yet"}</p>
      <p>Y: {clickLoc?.y || "No Clicks Yet"}</p>
    </div>
  );
};

export default CleanUpFunction;
