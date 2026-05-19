import React, { useState } from "react";
import "./Tasks.css";

function Tasks() {

const [tasks] = useState([

{
id:1,
task:"Website UI Design",
employee:"Prince Sharma",
deadline:"20-05-2026",
priority:"High",
status:"Pending"
},

{
id:2,
task:"Backend API Development",
employee:"Aman Khan",
deadline:"22-05-2026",
priority:"Medium",
status:"Completed"
},

{
id:3,
task:"Database Setup",
employee:"Riya Patel",
deadline:"25-05-2026",
priority:"Low",
status:"Pending"
},

{
id:4,
task:"Testing & Deployment",
employee:"Rahul Singh",
deadline:"28-05-2026",
priority:"High",
status:"Pending"
}

]);

const sendReminder = (name, task) => {
alert(
`WhatsApp reminder sent to ${name} for ${task}`
);
};

return (

<div className="task-container">

<h1>Task Management</h1>

<div className="task-table">

<table>

<thead>

<tr>
<th>ID</th>
<th>Task Name</th>
<th>Employee</th>
<th>Deadline</th>
<th>Priority</th>
<th>Status</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{tasks.map((item)=>(

<tr key={item.id}>

<td>{item.id}</td>
<td>{item.task}</td>
<td>{item.employee}</td>
<td>{item.deadline}</td>

<td>

<span className={
item.priority==="High"
? "high"
: item.priority==="Medium"
? "medium"
: "low"
}>

{item.priority}

</span>

</td>

<td>

<span className={
item.status==="Completed"
? "completed"
: "pending"
}>

{item.status}

</span>

</td>

<td>

<button
className="task-btn"
onClick={() =>
sendReminder(
item.employee,
item.task
)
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

export default Tasks;