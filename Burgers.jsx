import burger from "../assets/burger.jpg";

function Burgers() {
  return (
    <div className="cards-container">
      <div className="card">
        <img src={burger} alt="burger" />
        <div className="card-content">
          <h2>Cheese Burger</h2>
          <p>Price : ₹199</p>
        </div>
      </div>
    </div>
  );
}

export default Burgers;