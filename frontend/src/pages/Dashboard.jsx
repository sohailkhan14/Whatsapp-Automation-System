import { Link } from "react-router-dom";

import "./dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <h1>WhatsApp Automation Dashboard</h1>

      <div className="cards">


 <div className="card">
          <h3> <Link to = "/employeelist" > Total Employee </Link>  </h3>
          <p>4</p>
        </div>

        <div className="card">
          <h3> <Link to = "/interview"> Interviews Scheduling </Link></h3>
          <p> 3 Scheduled</p>
        </div>

        <div className="card">
          <h3> <Link to = "/attendance"> Attendance Alerts </Link></h3>
          <p>4 Pending</p>
        </div>



<div className="card">
          <h3> <Link to = "/leave"> Leave Approval / Rejection </Link></h3>
          <p>3</p> 
        </div>

        <div className="card">
          <h3> <Link to = "/tasks">Tasks Assignments </Link></h3>
          <p>4 Active</p>
        </div>


 <div className="card">
          <h3> <Link to = "/offerletters">Offer letters </Link></h3>
          <p>3 Active</p>
        </div>
 

 <div className="card">
          <h3> <Link to = "/salarynotifications"> Salary Notification </Link></h3>
          <p>4 Active </p>
        </div>
          
          <div className="card">
          <h3> <Link to = "/meetingreminders"> Meeting Reminders </Link></h3>
          <p>3 Active </p>
        </div>

 <div className="card">
          <h3> <Link to = "/projectdeadlines"> Project Deadlines </Link></h3>
          <p>3 Active </p>
        </div>

 <div className="card">
          <h3> <Link to = "/candidateshortlisting"> Candidate Shortlisting </Link></h3>
          <p>3 Active </p>
        </div>

 <div className="card">
          <h3> <Link to = "/employeeannouncements"> Employee Announcements </Link></h3>
          <p>3 Active </p>
        </div>
   
        <div className="card">
          <h3> <Link to = "/notifications" > Notifications</Link></h3>
          <p>4 Sent</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;