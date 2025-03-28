import { useState, useEffect } from "react";

const url = "http://localhost:5500/people";

const FetchData = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          setIsError(!isError);
          throw new Error("Sorry somthing went wrong, please try again ;)");
        }
        const results = await response.json();
        setData(results);
      } catch (err) {
        setErrorMsg(err.message);
      } finally {
        setIsLoading(!isLoading);
      }
    };

    setTimeout(() => getData(), 2000);
  }, []);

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
