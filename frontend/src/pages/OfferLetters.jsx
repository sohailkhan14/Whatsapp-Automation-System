import React from "react";
import "./OfferLetters.css";

const offerData = [
  {
    id: 1,
    name: "Rahul Sharma",
    position: "Frontend Developer",
    joiningDate: "01-06-2026",
    salary: "₹35,000",
    status: "Sent"
  },
  {
    id: 2,
    name: "Priya Singh",
    position: "Backend Developer",
    joiningDate: "05-06-2026",
    salary: "₹40,000",
    status: "Pending"
  },
  {
    id: 3,
    name: "Amit Verma",
    position: "UI/UX Designer",
    joiningDate: "10-06-2026",
    salary: "₹32,000",
    status: "Sent"
  }
];

function OfferLetters() {

  const sendWhatsApp = (name) => {
    alert(`Offer Letter sent to ${name} on WhatsApp`);
  };

  const downloadLetter = (name) => {
    alert(`Downloading ${name}'s Offer Letter`);
  };

  return (
    <div className="offer-container">
      <h1>Offer Letters</h1>

      <div className="offer-table">
        <table>
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Position</th>
              <th>Joining Date</th>
              <th>Salary</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {offerData.map((candidate) => (
              <tr key={candidate.id}>
                <td>{candidate.name}</td>
                <td>{candidate.position}</td>
                <td>{candidate.joiningDate}</td>
                <td>{candidate.salary}</td>

                <td>
                  <span
                    className={
                      candidate.status === "Sent"
                        ? "sent"
                        : "pending"
                    }
                  >
                    {candidate.status}
                  </span>
                </td>

                <td>
                  <button className="view-btn">
                    View
                  </button>

                  <button
                    className="whatsapp-btn"
                    onClick={() =>
                      sendWhatsApp(candidate.name)
                    }
                  >
                    WhatsApp
                  </button>

                  <button
                    className="download-btn"
                    onClick={() =>
                      downloadLetter(candidate.name)
                    }
                  >
                    Download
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

export default OfferLetters;