import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>Sunrise Hotel</h1>
        <p>Experience comfort and luxury</p>
      </header>

      <section className="details">
        <h2>Hotel Details</h2>
        <p>Located in the heart of the city, Sunrise Hotel offers the best experience for your stay.</p>
      </section>

      <section className="rooms">
        <h2>Available Rooms</h2>
        <ul>
          <li>Deluxe Room - ₹3500/night</li>
          <li>Super Deluxe Room - ₹4500/night</li>
          <li>Suite - ₹6500/night</li>
        </ul>
      </section>

      <section className="facilities">
        <h2>Facilities</h2>
        <p>Free Wi-Fi, Swimming Pool, Gym, Spa, 24/7 Room Service</p>
      </section>

      <section className="gallery">
        <h2>Gallery</h2>
        <img src="https://picsum.photos/200/150" alt="room" />
        <img src="https://picsum.photos/201/150" alt="lobby" />
        <img src="https://picsum.photos/202/150" alt="pool" />
      </section>

      <section className="booking">
        <h2>Book Your Stay</h2>
        <form>
          <label>Check-in: <input type="date" required /></label>
          <label>Check-out: <input type="date" required /></label>
          <label>Guests: <input type="number" min="1" max="10" required /></label>
          <label>Room Type:
            <select required>
              <option>Deluxe</option>
              <option>Super Deluxe</option>
              <option>Suite</option>
            </select>
          </label>
          <button type="submit">Book Now</button>
        </form>
      </section>

      <footer className="footer">
        <p>Contact us: info@sunrisehotel.com | +91 98765 43210</p>
      </footer>
    </div>
  );
}

export default App;
