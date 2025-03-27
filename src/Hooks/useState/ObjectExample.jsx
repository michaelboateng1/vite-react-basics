import { useState } from "react";
import { people as data } from "../../db/db";
const ObjectExample = () => {
  const [people, setPeople] = useState(Object.values(data));

  return (
    <>
      {people.map((person, index) => {
        const { name, age, school, country } = person;

        return (
          <div className="container" key={index}>
            <h2>Name: {name}</h2>
            <p>Age: {age}</p>
            <p>School: {school}</p>
            <p>Country: {country}</p>
          </div>
        );
      })}
    </>
  );
};

export default ObjectExample;
