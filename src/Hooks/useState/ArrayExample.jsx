import { useState } from "react";
import { data } from "../../db/db";
const ArrayExample = () => {
  const [people, setPeople] = useState(data);

  const hundleRemove = (id) => {
    const newPeople = people.filter((person) => person.id !== id);
    setPeople(newPeople);
  };

  const hundleReset = () => {
    setPeople(data);
  };

  return (
    <>
      {people.map((person) => {
        return (
          <div className="container" key={person.id}>
            <p>{person.name}</p>
            <button className="btn" onClick={() => hundleRemove(person.id)}>
              Remove
            </button>
          </div>
        );
      })}
      <button className="btn" style={{ margin: "1em auto", width: "150px" }} onClick={hundleReset}>
        Reset
      </button>
    </>
  );
};

export default ArrayExample;
