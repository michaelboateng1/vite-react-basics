import { useEffect, useState, createContext } from "react";

import Users from "./Users";

const url = "http://localhost:5500/users";

export const UsersContext = createContext();

const GetUsers = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        setIsError(!isError);
        throw new Error("Something went wrong, please try agian");
      }
      const results = await response.json();
      setData(results);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(!isLoading);
    }
  };

  useEffect(() => {
    setTimeout(() => getData(), 3000);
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
    <UsersContext.Provider value={data}>
      <Users />
    </UsersContext.Provider>
  );
};

export default GetUsers;
