import React, { useState, useEffect } from "react";

const Task2ApiData = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch("https://dummyjson.com/users");
        const data = await response.json();
        setUsers(data.users);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <div className="text-center py-10">Loading users...</div>;
  if (error)
    return <div className="text-center text-red-500 py-10">Error: {error}</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 border-b pb-4">
        <h2 className="text-3xl font-bold text-gray-800">User Directory</h2>
        <p className="text-gray-500 mt-1">
          Fetching user data from DummyJSON API.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg shrink-0">
              <img src={user.image} alt={user.name} />
            </div>

            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-800">
                {user.firstName} {user.lastName}
              </h3>

              <div className="mt-2 space-y-1">
                <p className="text-sm text-gray-600 flex items-center gap-2">
                  <span className="font-medium text-gray-400 w-12">Email:</span>
                  {user.email}
                </p>
                <p className="text-sm text-gray-600 flex items-center gap-2">
                  <span className="font-medium text-gray-400 w-12">City:</span>
                  {user.address.city}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Task2ApiData;
