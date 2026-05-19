// import React, { useState } from "react";
// import "./Interview.css";

// function Interview() {

// const [interviews, setInterviews] = useState([
// {
// id:1,
// name:"Prince Sharma",
// phone:"+91 9876543210",
// position:"Frontend Developer",
// date:"20-05-2026",
// time:"11:00 AM",
// status:"Scheduled"
// },

// {
// id:2,
// name:"Aman Khan",
// phone:"+91 9876543211",
// position:"Backend Developer",
// date:"21-05-2026",
// time:"2:00 PM",
// status:"Pending"
// },

// {
// id:3,
// name:"Riya Patel",
// phone:"+91 9876543212",
// position:"UI/UX Designer",
// date:"22-05-2026",
// time:"4:00 PM",
// status:"Scheduled"
// }
// ]);

// const sendWhatsapp=(name)=>{
// alert(`WhatsApp notification sent to ${name}`);
// };

// return (

// <div className="interview-container">

// <h1>Interview Schedule</h1>

// <div className="table-container">

// <table>

// <thead>

// <tr>
// <th>ID</th>
// <th>Candidate</th>
// <th>Phone</th>
// <th>Position</th>
// <th>Date</th>
// <th>Time</th>
// <th>Status</th>
// <th>Action</th>
// <th> </th>

// </tr>

// </thead>

// <tbody>

// {interviews.map((item)=>(

// <tr key={item.id}>

// <td>{item.id}</td>
// <td>{item.name}</td>
// <td>{item.phone}</td>
// <td>{item.position}</td>
// <td>{item.date}</td>
// <td>{item.time}</td>
// <td>

// <span className={
// item.status==="Scheduled"
// ?
// "scheduled"
// :
// "pending"
// }>

// {item.status}

// </span>

// </td>

// <td>

// <button
// className="btn"
// onClick={()=>sendWhatsapp(item.name)}
// >

// Send WhatsApp

// </button>

// </td>

// </tr>

// ))}

// </tbody>

// </table>

// </div>

// </div>

// );

// }

// export default Interview;





import React, { useState } from "react";
import "./Interview.css";

function Interview() {

const [interviews, setInterviews] = useState([
{
id:1,
name:"Prince Sharma",
phone:"+91 9876543210",
position:"Frontend Developer",
date:"20-05-2026",
time:"11:00 AM",
status:"Scheduled"
},

{
id:2,
name:"Aman Khan",
phone:"+91 9876543211",
position:"Backend Developer",
date:"21-05-2026",
time:"2:00 PM",
status:"Pending"
},

{
id:3,
name:"Riya Patel",
phone:"+91 9876543212",
position:"UI/UX Designer",
date:"22-05-2026",
time:"4:00 PM",
status:"Scheduled"
}
]);

const sendWhatsapp=(name)=>{
alert(`WhatsApp notification sent to ${name}`);
};


// Edit Function
const editInterview = (id) => {

const updatedName = prompt("Enter Candidate Name:");
const updatedPhone = prompt("Enter Phone Number:");
const updatedPosition = prompt("Enter Position:");
const updatedDate = prompt("Enter Date:");
const updatedTime = prompt("Enter Time:");

setInterviews(
interviews.map((item)=>
item.id===id
?{
...item,
name:updatedName || item.name,
phone:updatedPhone || item.phone,
position:updatedPosition || item.position,
date:updatedDate || item.date,
time:updatedTime || item.time
}
:item
)
);

};

return (

<div className="interview-container">

<h1>Interview Schedule</h1>

<div className="table-container">

<table>

<thead>

<tr>
<th>ID</th>
<th>Candidate</th>
<th>Phone</th>
<th>Position</th>
<th>Date</th>
<th>Time</th>
<th>Status</th>
<th>WhatsApp</th>
<th>Edit</th>
</tr>

</thead>

<tbody>

{interviews.map((item)=>(

<tr key={item.id}>

<td>{item.id}</td>
<td>{item.name}</td>
<td>{item.phone}</td>
<td>{item.position}</td>
<td>{item.date}</td>
<td>{item.time}</td>

<td>

<span className={
item.status==="Scheduled"
?
"scheduled"
:
"pending"
}>

{item.status}

</span>

</td>

<td>

<button
className="btn"
onClick={()=>sendWhatsapp(item.name)}
>

Send WhatsApp

</button>

</td>

<td>

<button
className="edit-btn"
onClick={()=>editInterview(item.id)}
>

Edit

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

export default Interview;

