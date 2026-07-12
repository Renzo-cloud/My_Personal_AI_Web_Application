import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-800 text-white flex flex-col border-r border-gray-700">
      {/* Title */}
      <h2 className="text-xl font-bold p-4">Personal AI Assistant</h2>
      
      {/* Navigation */}
      <nav className="flex-1">
        <ul className="space-y-2 p-4">
          <li>
            <NavLink
              to="/chat"
              className={({ isActive }) =>
                `block px-3 py-2 rounded transition ${
                  isActive ? "bg-gray-900 font-bold" : "hover:bg-gray-700"
                }`
              }
            >
              Chat
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `block px-3 py-2 rounded transition ${
                  isActive ? "bg-gray-900 font-bold" : "hover:bg-gray-700"
                }`
              }
            >
              Dashboard
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  
  );
}

export default Sidebar;