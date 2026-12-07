import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchUsers } from "../services/api";
import { useAuth } from "../context/AuthContext";

function MainPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const { logout } = useAuth();

  useEffect(() => {
    fetchUsers()
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Users</h1>
        <button
          onClick={logout}
          className="text-sm text-red-700 hover:underline"
        >
          Log out
        </button>
      </div>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name..."
        className="w-full border rounded-lg px-3 py-2 mb-4"
      />

      {loading && <p>Loading users...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && filteredUsers.length === 0 && (
        <p className="text-gray-500">No users match "{search}"</p>
      )}

      <ul className="space-y-3">
        {filteredUsers.map((user) => (
          <li key={user.id}>
            <Link
              to={`/users/${user.id}`}
              className="block bg-white border rounded-lg p-4 hover:shadow"
            >
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MainPage;