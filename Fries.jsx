import fries from "../assets/fries.jpg";

function Fries() {
  return (
    <div className="cards-container">
      <div className="card">
        <img src={fries} alt="fries" />
        <div className="card-content">
          <h2>French Fries</h2>
          <p>Price : ₹99</p>
        </div>
      </div>
    </div>
  );
}

export default Fries;