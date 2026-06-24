import offer from "../assets/offer.png";

function Offers() {
  return (
    <div className="cards-container">
      <div className="card">
        <img src={offer} alt="offer" />
        <div className="card-content">
          <h2>50% OFF</h2>
          <p>Get 50% off on your first order</p>
        </div>
      </div>
    </div>
  );
}

export default Offers;