import { useState } from "react";

function ScheduleForm({ addSchedule }) {
  const [form, setForm] = useState({
    subject: "",
    teacher: "",
    room: "",
    day: "",
    start: "",
    end: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.subject || !form.day || !form.start || !form.end) return;
    addSchedule(form);
    setForm({ subject: "", teacher: "", room: "", day: "", start: "", end: "" });
  };

  return (
    <form className="schedule-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="subject"
        placeholder="Subject"
        value={form.subject}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="teacher"
        placeholder="Teacher"
        value={form.teacher}
        onChange={handleChange}
      />
      <input
        type="text"
        name="room"
        placeholder="Room"
        value={form.room}
        onChange={handleChange}
      />
      <select name="day" value={form.day} onChange={handleChange} required>
        <option value="">Day</option>
        <option value="Monday">Monday</option>
        <option value="Tuesday">Tuesday</option>
        <option value="Wednesday">Wednesday</option>
        <option value="Thursday">Thursday</option>
        <option value="Friday">Friday</option>
        <option value="Saturday">Saturday</option>
        <option value="Sunday">Sunday</option>
      </select>
      <input
        type="time"
        name="start"
        value={form.start}
        onChange={handleChange}
        required
      />
      <input
        type="time"
        name="end"
        value={form.end}
        onChange={handleChange}
        required
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default ScheduleForm;
