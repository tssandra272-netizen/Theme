import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AppProvider } from "./context/AppContext";

import Sidebar from "./component/Sidebar";
import Navbar from "./component/Navbar";

import Settings from "./page/Settings";
import Profile from "./page/Profile";
import Dashboard from "./page/Dashboard";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex min-h-screen bg-gray-50 dark:bg-[#101525]">

          <Sidebar />

          <div className="flex-1 min-w-0">
            <Navbar />

            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>

          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;