import React from "react";
import "./SalaryNotifications.css";

const salaryData = [
  {
    id: 1,
    name: "Rahul Sharma",
    salary: "₹35,000",
    paymentDate: "05-06-2026",
    status: "Paid",
  },
  {
    id: 2,
    name: "Priya Singh",
    salary: "₹42,000",
    paymentDate: "05-06-2026",
    status: "Pending",
  },
  {
    id: 3,
    name: "Amit Verma",
    salary: "₹38,000",
    paymentDate: "05-06-2026",
    status: "Paid",
  },
  {
    id: 4,
    name: "Neha Gupta",
    salary: "₹45,000",
    paymentDate: "05-06-2026",
    status: "Pending",
  }
];

function SalaryNotifications() {

  const sendNotification = (name) => {
    alert(`Salary notification sent to ${name}`);
  };

  return (
    <div className="salary-container">
      <h1>Salary Notifications</h1>

      <div className="salary-table">
        <table>
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Salary Amount</th>
              <th>Payment Date</th>
              <th>Status</th>
              <th>Notification</th>
            </tr>
          </thead>

          <tbody>
            {salaryData.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.name}</td>
                <td>{employee.salary}</td>
                <td>{employee.paymentDate}</td>

                <td>
                  <span
                    className={
                      employee.status === "Paid"
                        ? "paid"
                        : "pending"
                    }
                  >
                    {employee.status}
                  </span>
                </td>

                <td>
                  <button
                    className="notify-btn"
                    onClick={() =>
                      sendNotification(employee.name)
                    }
                  >
                    Send WhatsApp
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

export default SalaryNotifications;