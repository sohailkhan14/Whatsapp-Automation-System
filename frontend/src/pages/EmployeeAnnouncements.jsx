import React from "react";
import "./EmployeeAnnouncements.css";

function EmployeeAnnouncements() {

const announcements = [
{
id:1,
title:"Holiday Notice",
department:"All Employees",
date:"20-05-2026",
message:"Office will remain closed on Friday.",
status:"Active"
},

{
id:2,
title:"Meeting Update",
department:"IT Department",
date:"21-05-2026",
message:"Project meeting shifted to 2 PM.",
status:"Pending"
},

{
id:3,
title:"Salary Update",
department:"HR Department",
date:"22-05-2026",
message:"Salary will be credited tomorrow.",
status:"Active"
}
];

const sendAnnouncement=(title)=>{
alert(`WhatsApp announcement sent: ${title}`);
};

return (

<div className="announcement-container">

<h1>Employee Announcements</h1>

<div className="announcement-table">

<table>

<thead>

<tr>
<th>ID</th>
<th>Title</th>
<th>Department</th>
<th>Date</th>
<th>Message</th>
<th>Status</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{announcements.map((item)=>(

<tr key={item.id}>

<td>{item.id}</td>
<td>{item.title}</td>
<td>{item.department}</td>
<td>{item.date}</td>
<td>{item.message}</td>

<td>

<span
className={
item.status==="Active"
?
"active"
:
"pending"
}
>
{item.status}
</span>

</td>

<td>

<button
className="send-btn"
onClick={()=>sendAnnouncement(item.title)}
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

export default EmployeeAnnouncements;