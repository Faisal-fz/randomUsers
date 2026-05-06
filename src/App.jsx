import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(
          "https://api.freeapi.app/api/v1/public/randomusers"
        );

        const data = await res.json();

        setUsers(data.data.data);
      } catch (error) {
        console.log("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="container">
      <h1 className="heading">Random Users</h1>

      <div className="card-container">
        {users.map((user) => (
          <div className="card" key={user.login.uuid}>
            
            {/* User Image */}
            <img
              src={user.picture.large}
              alt={user.name.first}
              className="profile-image"
            />

            {/* User Name */}
            <h2 className="name">
              {user.name.title} {user.name.first} {user.name.last}
            </h2>

            {/* Gender */}
            <p className="gender">
              Gender: <span>{user.gender}</span>
            </p>

            {/* Address */}
            <div className="info">
              <p>
                <strong>Street:</strong>{" "}
                {user.location.street.number},{" "}
                {user.location.street.name}
              </p>

              <p>
                <strong>City:</strong> {user.location.city}
              </p>

              <p>
                <strong>State:</strong> {user.location.state}
              </p>

              <p>
                <strong>Country:</strong> {user.location.country}
              </p>

              <p>
                <strong>Email:</strong> {user.email}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;