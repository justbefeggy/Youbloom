import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchUserById } from "../services/api";

function DetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUserById(id)
      .then((data) => setUser(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <Link to="/" className="text-red-700 hover:underline text-sm">
        ← Back to users
      </Link>

      {loading && <p className="mt-6">Loading user...</p>}
      {error && <p className="mt-6 text-red-600">{error}</p>}

      {user && (
        <div className="bg-white border rounded-xl p-6 mt-4">
          <h1 className="text-2xl font-bold mb-1">{user.name}</h1>
          <p className="text-gray-500 mb-4">@{user.username}</p>

          <dl className="space-y-3 text-sm">
            <div>
              <dt className="font-semibold">Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt className="font-semibold">Phone</dt>
              <dd>{user.phone}</dd>
            </div>
            <div>
              <dt className="font-semibold">Website</dt>
              <dd>{user.website}</dd>
            </div>
            <div>
              <dt className="font-semibold">Company</dt>
              <dd>{user.company.name}</dd>
            </div>
            <div>
              <dt className="font-semibold">Address</dt>
              <dd>
                {user.address.street}, {user.address.city}
              </dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}

export default DetailPage;