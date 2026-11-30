import { BrowserRouter, Route, Routes } from "react-router";
import Body from "./Body";
import Login from "./Login";
import Profile from "./Profile";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Base Router (Parent One) */}
          <Route path="/" element={<Body />}>
            {/* Child Routes  IF YOU ACCESS CHILD WE CAN USE OUTLET OTHERWISE WON"T WORK*/}
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
