import React, { useState, useMemo, useCallback } from "react";
import UserList from "./components/UserList/UserList";

const App = () => {
  const [filter, setFilter] = useState("");

  const userList = useMemo(
    () => [
      { id: 1, name: "Алексей" },
      { id: 2, name: "Мария" },
      { id: 3, name: "Сергей" },
      { id: 4, name: "Екатерина" },
      { id: 5, name: "Иван" },
      { id: 6, name: "Андрей" },
      { id: 7, name: "Анна" },
    ],
    []
  );

  const filterUsers = useCallback(
    (text) => {
      const query = text.toLowerCase();

      return userList.filter((user) => user.name.toLowerCase().includes(query));
    },
    [userList]
  );

  const filteredUsers = useMemo(
    () => filterUsers(filter),
    [filter, filterUsers]
  );

  return (
    <div
      style={{
        fontFamily: "Roboto, sans-serif",
        maxWidth: "400px",
        margin: "50px auto",
        textAlign: "center",
      }}
    >
      <h1> Фильтрация пользователей</h1>
      <input
        type="text"
        placeholder="Введите имя..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginBottom: "20px",
          fontSize: "16px",
        }}
      />
      <UserList users={filteredUsers} />
    </div>
  );
};

export default App;
