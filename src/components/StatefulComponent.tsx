import { useState, useEffect } from "react";
import StatelessComponent from "./StatelessComponent";
import type { UserInterface } from "../assets/types/User.interface";

const StatefulComponent = () => {
  const [users, setUsers] = useState<UserInterface[]>([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h1>Users list</h1>
      <StatelessComponent users={users} />
    </div>
  );
};

export default StatefulComponent;
