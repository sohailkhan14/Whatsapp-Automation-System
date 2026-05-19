import React, { useState } from "react";
import "./Notifications.css";

function Notifications() {

const [notifications] = useState([

{
id:1,
name:"Prince Sharma",
type:"Interview",
message:"Interview scheduled tomorrow at 11:00 AM",
date:"18-05-2026",
time:"10:30 AM",
status:"Sent"
},

{
id:2,
name:"Aman Khan",
type:"Attendance",
message:"You were marked absent today",
date:"18-05-2026",
time:"11:00 AM",
status:"Pending"
},

{
id:3,
name:"Riya Patel",
type:"Task",
message:"Task deadline in 2 hours",
date:"18-05-2026",
time:"12:00 PM",
status:"Failed"
},

{
id:4,
name:"Rahul Singh",
type:"Leave",
message:"Leave request approved",
date:"18-05-2026",
time:"1:30 PM",
status:"Sent"
}

]);

const resendNotification = (name) => {
alert(`Notification resent to ${name}`);
};

return (

<div className="notification-container">

<h1>Notification History</h1>

<div className="notification-table">

<table>

<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Type</th>
<th>Message</th>
<th>Date</th>
<th>Time</th>
<th>Status</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{notifications.map((item)=>(

<tr key={item.id}>

<td>{item.id}</td>
<td>{item.name}</td>
<td>{item.type}</td>
<td>{item.message}</td>
<td>{item.date}</td>
<td>{item.time}</td>

<td>

<span
className={
item.status==="Sent"
? "sent"
: item.status==="Pending"
? "pending"
: "failed"
}
>

{item.status}

</span>

</td>

<td>

<button
className="notify-btn"
onClick={() =>
resendNotification(item.name)
}
>

Resend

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

export default Notifications;