import { useEffect, useState } from "react";
import User from "./User";

const url = "http://localhost:5500/users";
const FetchData = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetch(url);

        if (!response.ok) {
          setIsError(!isError);
          throw new Error("Somthing went wrong, please try again");
        }
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(!isLoading);
      }
    };

    setTimeout(() => getData(), 5000);
  }, []);

  return (
    <>
      {isLoading && (
        <div className="container">
          <h1>Loading...</h1>
        </div>
      )}
      {!isLoading && isError && (
        <div className="container">
          <h1>An Error occured, please try again</h1>
        </div>
      )}
      {!isLoading && !isError && <User users={users} />}
    </>
  );
};

export default FetchData;
