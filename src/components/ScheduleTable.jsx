function ScheduleTable({ schedules, deleteSchedule }) {
  return (
    <table className="schedule-table">
      <thead>
        <tr>
          <th>Subject</th>
          <th>Teacher</th>
          <th>Room</th>
          <th>Day</th>
          <th>Time</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {schedules.length === 0 ? (
          <tr>
            <td colSpan="6">No schedule yet</td>
          </tr>
        ) : (
          schedules.map((s, index) => (
            <tr key={index}>
              <td>{s.subject}</td>
              <td>{s.teacher}</td>
              <td>{s.room}</td>
              <td>{s.day}</td>
              <td>
                {s.start} - {s.end}
              </td>
              <td>
                <button onClick={() => deleteSchedule(index)}>Delete</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default ScheduleTable;
