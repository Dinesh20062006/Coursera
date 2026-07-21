import { useState } from "react";

function BookingForm() {
  const [form, setForm] = useState({
    date: "",
    time: "",
    guests: 1,
    occasion: "Birthday"
  });

  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.date || !form.time) {
      setMessage("Please select a date and time.");
      return;
    }

    if (form.guests < 1 || form.guests > 10) {
      setMessage("Guests must be between 1 and 10.");
      return;
    }

    setMessage("Your table has been successfully reserved!");
  }

  return (
    <section aria-labelledby="booking-title">
      <h1 id="booking-title">Reserve a Table</h1>

      <form onSubmit={handleSubmit}>

        <label htmlFor="date">
          Choose date
        </label>

        <input
          id="date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <label htmlFor="time">
          Choose time
        </label>

        <select
          id="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          required
        >
          <option value="">Select a time</option>
          <option value="17:00">5:00 PM</option>
          <option value="18:00">6:00 PM</option>
          <option value="19:00">7:00 PM</option>
          <option value="20:00">8:00 PM</option>
        </select>

        <label htmlFor="guests">
          Number of guests
        </label>

        <input
          id="guests"
          name="guests"
          type="number"
          min="1"
          max="10"
          value={form.guests}
          onChange={handleChange}
          required
        />

        <label htmlFor="occasion">
          Occasion
        </label>

        <select
          id="occasion"
          name="occasion"
          value={form.occasion}
          onChange={handleChange}
        >
          <option>Birthday</option>
          <option>Anniversary</option>
        </select>

        <button type="submit">
          Make Your Reservation
        </button>

        {message && (
          <p role="status">
            {message}
          </p>
        )}

      </form>
    </section>
  );
}

export default BookingForm;