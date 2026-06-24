import { Link } from "react-router-dom";
import banner from "../assets/banner.jpg"; 

function Header() {
  return (
    <>
      <header className="header">
        <div className="logo">Order</div>

        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/">Special Offers</Link>
          <Link to="/">Restaurants</Link>
          <Link to="/">Track Order</Link>

          <button className="login-btn">
            Login / Signup
          </button>
        </nav>
      </header>

      <div className="banner">
        <img src={banner} alt="banner" />
      </div>
    </>
  );
}

export default Header;