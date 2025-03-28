const User = ({ users }) => {
  return (
    <>
      {users.map((user) => {
        const { id, img, name } = user;
        return (
          <div className="container" key={id}>
            <img src={img} alt={name} />
            <h2>{name}</h2>
            <a href={`https://github.com/${name}`}>profile</a>
          </div>
        );
      })}
    </>
  );
};

export default User;
