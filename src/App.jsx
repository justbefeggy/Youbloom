import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <h1 className="p-6 text-2xl">Main page (coming soon)</h1>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;