import { Routes, Route } from "react-router-dom";
import { Home, Navbar } from "./components";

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
      </Routes>
    </>
  );
}

export default App;
