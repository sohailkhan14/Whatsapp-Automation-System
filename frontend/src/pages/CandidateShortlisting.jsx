import React, { useState } from "react";
import "./CandidateShortlisting.css";

function CandidateShortlisting() {

  const [candidates, setCandidates] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      position: "Frontend Developer",
      experience: "2 Years",
      skills: "React, JavaScript",
      status: "Pending",
    },
    {
      id: 2,
      name: "Priya Singh",
      position: "Backend Developer",
      experience: "3 Years",
      skills: "Node.js, MongoDB",
      status: "Pending",
    },
    {
      id: 3,
      name: "Amit Verma",
      position: "UI/UX Designer",
      experience: "1 Year",
      skills: "Figma, Photoshop",
      status: "Pending",
    }
  ]);

  const updateStatus = (id, newStatus) => {
    setCandidates(
      candidates.map((candidate) =>
        candidate.id === id
          ? { ...candidate, status: newStatus }
          : candidate
      )
    );
  };

  const sendWhatsApp = (name) => {
    alert(`WhatsApp message sent to ${name}`);
  };

  return (
    <div className="candidate-container">
      <h1>Candidate Shortlisting</h1>

      <div className="candidate-table">
        <table>
          <thead>
            <tr>
              <th>Candidate Name</th>
              <th>Position</th>
              <th>Experience</th>
              <th>Skills</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {candidates.map((candidate) => (
              <tr key={candidate.id}>
                <td>{candidate.name}</td>
                <td>{candidate.position}</td>
                <td>{candidate.experience}</td>
                <td>{candidate.skills}</td>

                <td>
                  <span
                    className={`status ${candidate.status.toLowerCase()}`}
                  >
                    {candidate.status}
                  </span>
                </td>

                <td>
                  {candidate.status === "Pending" ? (
                    <>
                      <button
                        className="shortlist-btn"
                        onClick={() =>
                          updateStatus(
                            candidate.id,
                            "Shortlisted"
                          )
                        }
                      >
                        Shortlist
                      </button>

                      <button
                        className="reject-btn"
                        onClick={() =>
                          updateStatus(
                            candidate.id,
                            "Rejected"
                          )
                        }
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <button
                      className="whatsapp-btn"
                      onClick={() =>
                        sendWhatsApp(candidate.name)
                      }
                    >
                      Send WhatsApp
                    </button>
                  )}
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default CandidateShortlisting;