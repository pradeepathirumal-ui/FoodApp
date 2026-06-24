import { Routes, Route, NavLink } from "react-router-dom";
import Header from "./component/Header";
import Offers from "./component/Offers";
import Burgers from "./component/Burgers";
import Fries from "./component/Fries";
import Snacks from "./component/Snacks";

function App() {
  return (
    <>
      <Header />

      <nav className="menu">
        <NavLink to="/">Offers</NavLink>
        <NavLink to="/burgers">Burgers</NavLink>
        <NavLink to="/fries">Fries</NavLink>
        <NavLink to="/snacks">Snacks</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Offers />} />
        <Route path="/burgers" element={<Burgers />} />
        <Route path="/fries" element={<Fries />} />
        <Route path="/snacks" element={<Snacks />} />
      </Routes>
    </>
  );
}

export default App;