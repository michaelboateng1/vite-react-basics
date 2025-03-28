import { useContext } from "react";
import { UsersContext } from "./GetUsers";
const User = () => {
  const data = useContext(UsersContext);
  return (
    <>
      {data.map((user) => {
        const { img, name, id } = user;
        return (
          <div className="container" key={id}>
            <img src={img} alt="" />
            <h2>Name: {name}</h2>
            <a href={`https://${name.toLowerCase()}`}>profile</a>
          </div>
        );
      })}
    </>
  );
};

export default User;
