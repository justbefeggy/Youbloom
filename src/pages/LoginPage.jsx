import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validatePhone } from "../utils/validators";

function LoginPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const validationError = validatePhone(phone);
    if (validationError) {
      setError(validationError);
      return;
    }

    const success = login(phone);
    if (!success) {
      setError("This number is not registered. Try +254712345678");
      return;
    }

    navigate("/");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow w-full max-w-sm"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">Welcome to youbloom</h1>

        <label htmlFor="phone" className="block text-sm font-medium mb-1">
          Phone number
        </label>
        <input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+2348012345678"
          className="w-full border rounded-lg px-3 py-2 mb-2"
        />
        <p className="text-xs text-gray-500 mb-2">Demo number: +254712345678</p>

        {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

        <button
          type="submit"
          className="w-full bg-red-700 text-white py-2 rounded-lg mt-2 hover:bg-red-800"
        >
          Log in
        </button>
      </form>
    </div>
  );
}

export default LoginPage;