import React from "react";
import "./MeetingReminders.css";

const meetings = [
  {
    id: 1,
    title: "Project Discussion",
    date: "20-05-2026",
    time: "10:00 AM",
    participants: "Rahul, Priya, Amit",
    status: "Upcoming"
  },
  {
    id: 2,
    title: "Client Meeting",
    date: "21-05-2026",
    time: "02:30 PM",
    participants: "Neha, Rohit",
    status: "Upcoming"
  },
  {
    id: 3,
    title: "HR Interview",
    date: "22-05-2026",
    time: "11:30 AM",
    participants: "Anjali, Vivek",
    status: "Completed"
  }
];

function MeetingReminders() {

  const sendReminder = (meetingTitle) => {
    alert(`WhatsApp reminder sent for ${meetingTitle}`);
  };

  return (
    <div className="meeting-container">
      <h1>Meeting Reminders</h1>

      <div className="meeting-table">
        <table>
          <thead>
            <tr>
              <th>Meeting</th>
              <th>Date</th>
              <th>Time</th>
              <th>Participants</th>
              <th>Status</th>
              <th>Reminder</th>
            </tr>
          </thead>

          <tbody>
            {meetings.map((meeting) => (
              <tr key={meeting.id}>
                <td>{meeting.title}</td>
                <td>{meeting.date}</td>
                <td>{meeting.time}</td>
                <td>{meeting.participants}</td>

                <td>
                  <span
                    className={
                      meeting.status === "Upcoming"
                        ? "upcoming"
                        : "completed"
                    }
                  >
                    {meeting.status}
                  </span>
                </td>

                <td>
                  <button
                    className="reminder-btn"
                    onClick={() =>
                      sendReminder(meeting.title)
                    }
                  >
                    Send Reminder
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default MeetingReminders;