// useState
import Counter from "./Hooks/useState/Counter";
import ArrayExample from "./Hooks/useState/ArrayExample";
import ObjectExample from "./Hooks/useState/ObjectExample";

// useEffect
import Counters from "./Hooks/useEffect/Countres";
import FetchData from "./Hooks/useEffect/FetchData";
import CleanUpFunction from "./Hooks/useEffect/CleanUpFunction";

// Conditional Rendring;
import GetData from "./ConditionalRendring/FetchData";

const App = () => {
  return (
    <>
      {/* <Counter /> */}
      {/* <ArrayExample /> */}
      {/* <ObjectExample /> */}

      {/* <Counters /> */}
      {/* <FetchData /> */}
      {/* <CleanUpFunction /> */}
      <GetData />
    </>
  );
};

export default App;
