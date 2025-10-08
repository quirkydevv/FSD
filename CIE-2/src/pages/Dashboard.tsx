import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getSessionUser, getUsers, clearSessionUser } from "../utils/auth";

export default function Dashboard() {
  const navigate = useNavigate();
  const sessionUser = getSessionUser();
  const users = getUsers();

  useEffect(() => {
    if (!sessionUser) {
      navigate("/login");
    }
  }, [sessionUser, navigate]);

  const handleLogout = () => {
    clearSessionUser();
    navigate("/login");
  };

  if (!sessionUser) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-2 sm:p-6 flex flex-col items-center">
      <div className="w-full max-w-3xl">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-3xl font-extrabold text-indigo-700 tracking-tight">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-indigo-600 hover:bg-indigo-700 transition text-white px-6 py-2 rounded-lg font-semibold shadow"
          >
            Logout
          </button>
        </div>
        <div className="neumorphic p-6 sm:p-10 overflow-x-auto mb-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Registered Users</h2>
          <table className="min-w-full divide-y divide-gray-200 bg-transparent">
            <thead>
              <tr>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Name</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Email</th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-indigo-50 transition">
                  <td className="py-3 px-4 whitespace-nowrap">{u.name}</td>
                  <td className="py-3 px-4 whitespace-nowrap">{u.email}</td>
                  <td className="py-3 px-4 whitespace-nowrap capitalize">
                    <span className={
                      u.type === "admin"
                        ? "bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full text-xs font-semibold"
                        : "bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-semibold"
                    }>
                      {u.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="neumorphic mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-gray-700 rounded-xl shadow p-4">
          <span className="text-base">Logged in as:</span>
          <span className="font-bold text-indigo-700 text-lg">{sessionUser.name} <span className="text-xs font-normal text-gray-500">({sessionUser.type})</span></span>
        </div>
      </div>
    </div>
  );
} 