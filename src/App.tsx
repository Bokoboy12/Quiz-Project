import { Routes, Route } from "react-router-dom";
import { Navbar } from "./components";
import Home from "./pages/home";

import { Dashboard } from "./pages/dashboard";
import { SidebarNav } from "./pages/dashboard/components/sidebar";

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
      </Routes>
    </>
  );
}

export default App;
