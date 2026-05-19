import React from "react";
import "./EmployeeList.css";

const employees = [
  {
    id: 1,
    name: "Rahul Sharma",
    department: "HR",
    role: "HR Manager",
    phone: "+91 9876543210",
    status: "Active",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Priya Singh",
    department: "IT",
    role: "Frontend Developer",
    phone: "+91 9123456780",
    status: "Active",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Amit Verma",
    department: "Sales",
    role: "Sales Executive",
    phone: "+91 9988776655",
    status: "Inactive",
    image: "https://randomuser.me/api/portraits/men/51.jpg",
  },
  {
    id: 4,
    name: "Neha Gupta",
    department: "Marketing",
    role: "Marketing Lead",
    phone: "+91 9090909090",
    status: "Active",
    image: "https://randomuser.me/api/portraits/women/63.jpg",
  }
];

function EmployeeList() {
  return (
    <div className="employee-container">
      <h1>Employee List</h1>

      <div className="employee-table">
        <table>
          <thead>
            <tr>
              <th>Profile</th>
              <th>Name</th>
              <th>Department</th>
              <th>Role</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>
                  <img
                    src={employee.image}
                    alt={employee.name}
                    className="profile-img"
                  />
                </td>

                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>{employee.role}</td>
                <td>{employee.phone}</td>

                <td>
                  <span
                    className={
                      employee.status === "Active"
                        ? "active"
                        : "inactive"
                    }
                  >
                    {employee.status}
                  </span>
                </td>

                <td>
                  <button className="view-btn">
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

export default EmployeeList;