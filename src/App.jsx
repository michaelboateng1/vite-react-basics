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

// useReducer
import PeopleData from "./Hooks/useReducer/FetchData";

// useContext/ContextAPI
import GetUsers from "./Hooks/useContext/GetUsers";

const App = () => {
  return (
    <>
      {/* <Counter /> */}
      {/* <ArrayExample /> */}
      {/* <ObjectExample /> */}

      {/* <Counters /> */}
      {/* <FetchData /> */}
      {/* <CleanUpFunction /> */}
      {/* <GetData /> */}

      {/* <PeopleData /> */}

      <GetUsers />
    </>
  );
};

export default App;
