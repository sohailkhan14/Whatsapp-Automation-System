import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Interview from "./pages/Interview";
import Attendance from "./pages/Attendance";
import Tasks from "./pages/Tasks";
import Notifications from "./pages/Notifications";
import EmployeeList from "./pages/EmployeeList";
import LeaveManagement from "./pages/LeaveManagement";
import OfferLetters from "./pages/OfferLetters";
import SalaryNotifications from "./pages/SalaryNotifications";
import MeetingReminders from "./pages/MeetingReminders";
import ProjectDeadlines from "./pages/ProjectDeadlines";
import CandidateShortlisting from "./pages/CandidateShortlisting";
import EmployeeAnnouncements from "./pages/EmployeeAnnouncements";
function App() {
  return (
    <>
     
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/employeelist" element={<EmployeeList />} />
      <Route path="/interview" element={<Interview />} />
          <Route path="/attendance" element={<Attendance />} />
       <Route path="/tasks" element={<Tasks />} />
        <Route path="/leave" element={<LeaveManagement />} />
 <Route path="/offerletters" element={<OfferLetters />} />
 <Route path="/salarynotifications" element={<SalaryNotifications />} />
 <Route path="/meetingreminders" element={<MeetingReminders />} />

 <Route path="/projectdeadlines" element={<ProjectDeadlines/>} />

<Route path="/candidateshortlisting" element={<CandidateShortlisting/>} />


<Route path="/employeeannouncements" element={<EmployeeAnnouncements/>} />


       <Route path="/notifications" element={<Notifications />} /> 
      </Routes>
    </BrowserRouter>    
           
    </>
  );
}

export default App;
