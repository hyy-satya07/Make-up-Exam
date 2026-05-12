import { useState } from "react";

function Events({ events, setEvents }) {
  const [form, setForm] = useState({
    name: "",
    date: "",
    venue: "",
    organizer: ""
  });

  const handleAdd = () => {
    if (!form.name || !form.date) return;

    const newEvent = {
      ...form,
      status: "Upcoming"
    };

    setEvents([...events, newEvent]);

    setForm({ name: "", date: "", venue: "", organizer: "" });
  };

  const handleDelete = (index) => {
    setEvents(events.filter((_, i) => i !== index));
  };

  const markCompleted = (index) => {
    const updated = [...events];
    updated[index].status = "Completed";
    setEvents(updated);
  };

  return (
    <div className="events-container">
      
      <h1>EVENTS</h1>

      <div className="events-layout">

        {/* LEFT: FORM */}
        <div className="form-card">
          <h3>Add New Event</h3>

          <input 
            placeholder="Event Name"
            value={form.name}
            onChange={e => setForm({...form, name: e.target.value})}
          />

          <input 
            type="date"
            value={form.date}
            onChange={e => setForm({...form, date: e.target.value})}
          />

          <input 
            placeholder="Venue"
            value={form.venue}
            onChange={e => setForm({...form, venue: e.target.value})}
          />

          <input 
            placeholder="Organizer"
            value={form.organizer}
            onChange={e => setForm({...form, organizer: e.target.value})}
          />

          <button onClick={handleAdd}>+ Add Event</button>
        </div>

        {/* RIGHT: EVENT LIST */}
        <div className="event-list">
          <h3>All Events</h3>

          {events.length === 0 ? (
            <p>No events added</p>
          ) : (
            events.map((e, i) => (
              <div key={i} className="event-card">

                <div>
                  <h4>{e.name}</h4>
                  <p>{e.date}</p>
                  <p>{e.venue}</p>
                  <p>{e.organizer}</p>

                  <span className={e.status === "Upcoming" ? "badge upcoming" : "badge completed"}>
                    {e.status}
                  </span>
                </div>

                <div className="actions">
                  <button className="complete" onClick={() => markCompleted(i)}>✔</button>
                  <button className="delete" onClick={() => handleDelete(i)}>✖</button>
                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default Events;