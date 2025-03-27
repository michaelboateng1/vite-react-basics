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
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.log(error);
      }
    };

    getData();
  }, []);

  return (
    <>
      {users.map((user) => {
        return <User user={user} />;
      })}
    </>
  );
};

export default FetchData;
