import React, { useState } from "react";
import "./styles/App.scss";

const days = [
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy",
  "Chủ Nhật",
];
const shifts = ["Sáng", "Chiều", "Tối"];

// Hàm tiện ích: lấy Thứ Hai của tuần chứa date
const getMonday = (date) => {
  const d = new Date(date);
  const day = d.getDay(); // Chủ nhật = 0, Thứ 2 = 1 ...
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); 
  return new Date(d.setDate(diff));
};

function App() {
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [schedule, setSchedule] = useState({});
  const [changes, setChanges] = useState(0);

  // state lưu ngày hiện tại để tính tuần
  const [currentDate, setCurrentDate] = useState(new Date());

  // Tính ngày đầu tuần (Thứ Hai) và cuối tuần (Chủ Nhật)
  const startOfWeek = getMonday(currentDate);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);

  const formatDate = (date) =>
    date.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });

  const toggleShift = (day, shift) => {
    if (!selectedEmployee) return alert("Vui lòng chọn thành viên trước!");

    const key = `${day}-${shift}-${formatDate(startOfWeek)}`; // thêm tuần để tránh ghi đè
    setSchedule((prev) => {
      const current = prev[key] || [];
      let updated;
      if (current.includes(selectedEmployee)) {
        updated = current.filter((name) => name !== selectedEmployee);
      } else {
        updated = [...current, selectedEmployee];
      }
      return { ...prev, [key]: updated };
    });
    setChanges((c) => c + 1);
  };

  const handleSave = () => {
    console.log("Schedule đã lưu:", schedule);
    alert("Lưu thành công!");
    setChanges(0);
  };

  const handleCancel = () => {
    setSchedule({});
    setChanges(0);
  };

  const handlePrevWeek = () => {
    const prev = new Date(currentDate);
    prev.setDate(prev.getDate() - 7);
    setCurrentDate(prev);
  };

  const handleNextWeek = () => {
    const next = new Date(currentDate);
    next.setDate(next.getDate() + 7);
    setCurrentDate(next);
  };

  return (
    <div className="schedule-container">
      <header className="header">
        <h1>🕒 Đăng Ký Ca Trực Phòng</h1>
        <div className="week-nav">
          <button onClick={handlePrevWeek}>{"< Tuần trước"}</button>
          <span>
            {formatDate(startOfWeek)} - {formatDate(endOfWeek)}
          </span>
          <button onClick={handleNextWeek}>{"Tuần sau >"}</button>
        </div>
      </header>

      <div className="white">
        <section className="employee-select">
          <label>👤 Chọn Thành Viên</label>
          <select onChange={(e) => setSelectedEmployee(e.target.value)}>
            <option value="">-- Chọn thành viên --</option>
            <option value="Phạm Dương">Phạm Dương</option>
            <option value="Thế Phong">Thế Phong</option>
            <option value="Nguyễn Hậu">Nguyễn Hậu</option>
            <option value="Quốc Bảo">Quốc Bảo</option>
            <option value="Vũ Bảo">Vũ Bảo</option>
            <option value="Thành Long">Thành Long</option>
            <option value="Hoàng Duy">Hoàng Duy</option>
          </select>
          {selectedEmployee && (
            <p className="selected">Đã chọn: {selectedEmployee}</p>
          )}
        </section>

        <section className="table-section">
          <table>
            <thead>
              <tr>
                <th>Ca</th>
                {days.map((day, idx) => {
                  const d = new Date(startOfWeek);
                  d.setDate(startOfWeek.getDate() + idx);
                  return (
                    <th key={day}>
                      {day} <br />({d.getDate()}/{d.getMonth() + 1})
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {shifts.map((shift) => (
                <tr key={shift}>
                  <td className="shift">{shift}</td>
                  {days.map((day, idx) => {
                    const d = new Date(startOfWeek);
                    d.setDate(startOfWeek.getDate() + idx);
                    const key = `${day}-${shift}-${formatDate(startOfWeek)}`;
                    return (
                      <td
                        key={key}
                        className="cell"
                        onClick={() => toggleShift(day, shift)}
                      >
                        {(schedule[key] || []).map((name) => (
                          <div className="tag" key={name}>
                            {name} <span className="remove">×</span>
                          </div>
                        ))}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="actions">
          <button
            className="save"
            onClick={handleSave}
            disabled={changes === 0}
          >
            💾 Lưu thay đổi {changes > 0 && `(${changes})`}
          </button>
          <button className="cancel" onClick={handleCancel}>
            ↩️ Hủy thay đổi
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
