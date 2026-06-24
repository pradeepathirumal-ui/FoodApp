import snacks from "../assets/snacks.jpg";

function Snacks() {
  return (
    <div className="cards-container">
      <div className="card">
        <img src={snacks} alt="snacks" />
        <div className="card-content">
          <h2>Chicken Nuggets</h2>
          <p>Price : ₹149</p>
        </div>
      </div>
    </div>
  );
}

export default Snacks;