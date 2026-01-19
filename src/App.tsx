// src/App.tsx
import { Routes, Route } from "react-router-dom";
import { Navbar } from "./components";
import { Dashboard } from "./pages/dashboard";
import { SidebarNav } from "./pages/dashboard/components/sidebar";

// import pages
import Home from "./pages/home";
import Profile from "./pages/dashboard/components/profile/components/get-profile/profile";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Navbar />
              <Home />
            </div>
          }
        ></Route>
        <Route
          path="/dashboard"
          element={
            <div>
              <Dashboard />
              <SidebarNav />
            </div>
          }
        ></Route>
        <Route
          path="/profile"
          element={
            <div>
              <SidebarNav />
              <Dashboard />
            </div>
          }
        ></Route>
      </Routes>
    </>
  );
}

export default App;
