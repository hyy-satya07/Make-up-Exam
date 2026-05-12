import { useState } from "react";

function Participants({ participants, setParticipants, events }) {

  const [form, setForm] = useState({
    name: "",
    email: "",
    event: ""
  });

  const addParticipant = () => {
    if (!form.name || !form.email || !form.event) return;

    setParticipants([...participants, form]);

    setForm({ name: "", email: "", event: "" });
  };

  const deleteParticipant = (index) => {
    setParticipants(participants.filter((_, i) => i !== index));
  };

  return (
    <div className="participants-container" style={{ backgroundColor: '#7af1e8', padding: '20px' }}>

      <h1>PARTICIPANTS</h1>

      <div className="participants-layout">

        {/* LEFT: FORM */}
        <div className="participant-form">
          <h3>Add Participant</h3>

          <input
            placeholder="Name"
            value={form.name}
            onChange={e => setForm({...form, name: e.target.value})}
          />

          <input
            placeholder="Email"
            value={form.email}
            onChange={e => setForm({...form, email: e.target.value})}
          />

          <select
            value={form.event}
            onChange={e => setForm({...form, event: e.target.value})}
          >
            <option value="">Select Event</option>
            {events.map((e, i) => (
              <option key={i}>{e.name}</option>
            ))}
          </select>

          <button onClick={addParticipant}>+ Add</button>
        </div>

        {/* RIGHT: LIST */}
        <div className="participant-list">
          <h3>All Participants</h3>

          {participants.length === 0 ? (
            <p>No participants added</p>
          ) : (
            participants.map((p, i) => (
              <div key={i} className="participant-card">

                <div>
                  <h4>{p.name}</h4>
                  <p>{p.email}</p>
                  <span className="event-tag">{p.event}</span>
                </div>

                <button 
                  className="delete"
                  onClick={() => deleteParticipant(i)}
                >
                  ✖
                </button>

              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}

export default Participants;