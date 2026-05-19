import React, { useState } from "react";
import "./LeaveManagement.css";

function LeaveManagement() {
  const [leaveRequests, setLeaveRequests] = useState([
    {
      id: 1,
      employee: "Rahul Sharma",
      leaveType: "Sick Leave",
      from: "18-05-2026",
      to: "20-05-2026",
      status: "Pending",
    },
    {
      id: 2,
      employee: "Priya Singh",
      leaveType: "Casual Leave",
      from: "22-05-2026",
      to: "24-05-2026",
      status: "Pending",
    },
    {
      id: 3,
      employee: "Amit Verma",
      leaveType: "Emergency Leave",
      from: "25-05-2026",
      to: "26-05-2026",
      status: "Pending",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setLeaveRequests(
      leaveRequests.map((request) =>
        request.id === id
          ? { ...request, status: newStatus }
          : request
      )
    );
  };

  return (
    <div className="leave-container">
      <h1>Leave Management</h1>

      <div className="leave-table">
        <table>
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Leave Type</th>
              <th>From</th>
              <th>To</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {leaveRequests.map((request) => (
              <tr key={request.id}>
                <td>{request.employee}</td>
                <td>{request.leaveType}</td>
                <td>{request.from}</td>
                <td>{request.to}</td>

                <td>
                  <span
                    className={`status ${request.status.toLowerCase()}`}
                  >
                    {request.status}
                  </span>
                </td>

                <td>
                  {request.status === "Pending" ? (
                    <>
                      <button
                        className="approve-btn"
                        onClick={() =>
                          updateStatus(request.id, "Approved")
                        }
                      >
                        Approve
                      </button>

                      <button
                        className="reject-btn"
                        onClick={() =>
                          updateStatus(request.id, "Rejected")
                        }
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span>No Action</span>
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

export default LeaveManagement;