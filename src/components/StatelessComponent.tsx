import type { UserInterface } from "../assets/types/User.interface";

const StatelessComponent = ({ users }: { users: UserInterface[] }) => {
  return (
    <ul>
      {users.map(({ id, name, email }) => (
        <li key={id}>
          <h2>{name}</h2>
          <p>{email}</p>
          <hr />
        </li>
      ))}
    </ul>
  );
};

export default StatelessComponent;
