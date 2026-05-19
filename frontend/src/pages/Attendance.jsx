import React, { useState } from "react";
import "./Attendance.css";

function Attendance() {

const [employees] = useState([

{
id:101,
name:"Prince Sharma",
phone:"+91 9876543210",
date:"18-05-2026",
status:"Absent"
},

{
id:102,
name:"Aman Khan",
phone:"+91 9876543211",
date:"18-05-2026",
status:"Present"
},

{
id:103,
name:"Riya Patel",
phone:"+91 9876543212",
date:"18-05-2026",
status:"Late"
},

{
id:104,
name:"Rahul Singh",
phone:"+91 9876543213",
date:"18-05-2026",
status:"Absent"
}

]);

const sendAlert = (name,status)=>{

alert(
`Attendance alert sent to ${name} (${status})`
);

};

return (

<div className="attendance-container">

<h1>Attendance Alerts</h1>

<div className="attendance-table">

<table>

<thead>

<tr>
<th>ID</th>
<th>Employee</th>
<th>Phone</th>
<th>Date</th>
<th>Status</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{employees.map((employee)=>(

<tr key={employee.id}>

<td>{employee.id}</td>

<td>{employee.name}</td>

<td>{employee.phone}</td>

<td>{employee.date}</td>

<td>

<span
className={
employee.status==="Present"
? "present"
: employee.status==="Absent"
? "absent"
: "late"
}
>

{employee.status}

</span>

</td>

<td>

<button
className="alert-btn"
onClick={()=>
sendAlert(
employee.name,
employee.status
)
}
>

Send Alert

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

export default Attendance;