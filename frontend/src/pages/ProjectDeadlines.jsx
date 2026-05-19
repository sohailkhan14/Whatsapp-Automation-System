import React from "react";
import "./ProjectDeadlines.css";

const projects = [
  {
    id: 1,
    projectName: "E-Commerce Website",
    assignedTo: "Rahul Sharma",
    deadline: "25-05-2026",
    progress: "80%",
    status: "In Progress"
  },
  {
    id: 2,
    projectName: "HR Management System",
    assignedTo: "Priya Singh",
    deadline: "30-05-2026",
    progress: "60%",
    status: "Pending"
  },
  {
    id: 3,
    projectName: "WhatsApp Automation",
    assignedTo: "Amit Verma",
    deadline: "15-06-2026",
    progress: "100%",
    status: "Completed"
  }
];

function ProjectDeadlines() {

  const sendReminder = (project) => {
    alert(`Reminder sent for ${project}`);
  };

  return (
    <div className="project-container">
      <h1>Project Deadlines</h1>

      <div className="project-table">
        <table>
          <thead>
            <tr>
              <th>Project Name</th>
              <th>Assigned To</th>
              <th>Deadline</th>
              <th>Progress</th>
              <th>Status</th>
              <th>Reminder</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td>{project.projectName}</td>
                <td>{project.assignedTo}</td>
                <td>{project.deadline}</td>
                <td>{project.progress}</td>

                <td>
                  <span
                    className={
                      project.status === "Completed"
                        ? "completed"
                        : project.status === "In Progress"
                        ? "progress"
                        : "pending"
                    }
                  >
                    {project.status}
                  </span>
                </td>

                <td>
                  <button
                    className="reminder-btn"
                    onClick={() =>
                      sendReminder(project.projectName)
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

export default ProjectDeadlines;