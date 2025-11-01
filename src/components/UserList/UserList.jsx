import React from "react";

const UserList = React.memo(({ users }) => {
  console.log("Рендер списка пользователей");

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {users.length > 0 ? (
        users.map((user) => (
          <li
            key={user.id}
            style={{
              padding: "10px 15px",
              margin: "5px 0",
              backgroundColor: "#f5f5f5",
              borderRadius: "8px",
              textAlign: "left",
            }}
          >
            {user.name}
          </li>
        ))
      ) : (
        <p>Нет совпадений</p>
      )}
    </ul>
  );
});

export default UserList;
