import React, { useState } from "react";
import "./Calendar.css";

function Calendar() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [notes, setNotes] = useState("");

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const handleDateClick = (day) => {
        const selected = new Date(year, month, day);

        if (!startDate || (startDate && endDate)) {
            setStartDate(selected);
            setEndDate(null);
        } else {
            if (selected < startDate) {
                setEndDate(startDate);
                setStartDate(selected);
            } else {
                setEndDate(selected);
            }
        }
    };

    const isInRange = (day) => {
        if (!startDate || !endDate) return false;
        const date = new Date(year, month, day);
        return date >= startDate && date <= endDate;
    };

    const isStart = (day) =>
        startDate &&
        day === startDate.getDate() &&
        month === startDate.getMonth() &&
        year === startDate.getFullYear();

    const isEnd = (day) =>
        endDate &&
        day === endDate.getDate() &&
        month === endDate.getMonth() &&
        year === endDate.getFullYear();

    const days = [];

    // Empty spaces before first day
    for (let i = 0; i < firstDay; i++) {
        days.push(<div key={"e" + i} className="day empty"></div>);
    }

    // Days of month
    for (let d = 1; d <= daysInMonth; d++) {
        days.push(
            <div
                key={d}
                className={`day 
          ${isStart(d) ? "start" : ""} 
          ${isEnd(d) ? "end" : ""} 
          ${isInRange(d) ? "range" : ""}
        `}
                onClick={() => handleDateClick(d)}
            >
                {d}
            </div>
        );
    }

    return (
        <div className="container">
            {/* Image */}
            <div className="image-section">
                <img
                    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
                    alt="calendar"
                />
            </div>

            {/* Calendar */}
            <div className="calendar-section">
                <h2>
                    {currentDate.toLocaleString("default", { month: "long" })} {year}
                </h2>

                <div className="grid">{days}</div>
            </div>

            {/* Notes */}
            <div className="notes-section">
                <h3>Notes</h3>
                <textarea
                    placeholder="Write your notes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                />
            </div>
        </div>
    );
}

export default Calendar;