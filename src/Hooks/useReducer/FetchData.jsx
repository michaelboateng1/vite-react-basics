import { useEffect, useReducer } from "react";

import reducer from "./reducer";
import { REMOVE_LOADING, AN_ERROR_OCCURED, DISPLAY_ERROR_MESSAGE, RECIVED_DATA } from "./types";

const url = "http://localhost:5500/people";

const defaultState = {
  isLoading: true,
  isError: false,
  errorMsg: "",
  data: [],
};

const FetchData = () => {
  const [state, dispatch] = useReducer(reducer, defaultState);

  const getData = async () => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        dispatch({ type: AN_ERROR_OCCURED });
        throw new Error("Somthing wen wrong, please try again...");
      }
      const result = await response.json();

      dispatch({ type: RECIVED_DATA, payload: result });
    } catch (err) {
      dispatch({ type: DISPLAY_ERROR_MESSAGE, payload: err.message });
    } finally {
      dispatch({ type: REMOVE_LOADING });
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const { isLoading, isError, errorMsg, data } = state;

  if (isLoading) {
    return (
      <div className="container">
        <p>Loading...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container">
        <p>{errorMsg}</p>
      </div>
    );
  }

  return (
    <>
      {data.map((person) => {
        return (
          <div className="container" key={person.id}>
            <h2>{person.name}</h2>
          </div>
        );
      })}
    </>
  );
};

export default FetchData;
