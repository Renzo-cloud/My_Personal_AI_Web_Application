import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Chat from "./pages/Chat";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Router>
     <div className="flex">
  <Sidebar />
  <div className="flex-1 p-6 bg-gray-100">
    <Routes>
      <Route path="/" element={<Navigate to="/chat" />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  </div>
</div>
    </Router>
  );
}

export default App;
