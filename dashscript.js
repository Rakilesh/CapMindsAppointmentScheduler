 
 
 function displayAppointments(appointments) {
  const appointmentdisplay = document.getElementById("appointmentList");
  appointmentdisplay.innerHTML = "";


 
    console.log(appointments);
    console.log(appointments.length);



  appointments.forEach(function (appointment, index) {
    console.log(index);
    console.log(appointment.patientName);

    const card = document.createElement("div");
    const model = document.getElementById("appoinmentmodel");
  
    card.className = "appointment-card";

    card.innerHTML = `
            <h3>${appointment.patientName}</h3>
            <p><strong>Doctor:</strong> ${appointment.doctorName}</p>
            <p><strong>Hospital:</strong> ${appointment.hospitalName}</p>
            <p><strong>Specialty:</strong> ${appointment.specialty}</p>
            <p><strong>Date:</strong> ${appointment.date}</p>
            <p><strong>Time:</strong> ${appointment.time}</p>
            <p><strong>Reason:</strong> ${appointment.reason}</p>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>

        `;
    const deleteButton = card.querySelector(".delete-btn");

    deleteButton.addEventListener("click", function () {
      appointments.splice(index, 1);
      localStorage.setItem("appointmentdata", JSON.stringify(appointments));
      displayAppointments(appointments);
    }); 


    
const editButton = card.querySelector(".edit-btn");
editButton.addEventListener("click", function () {
 model.style.display = "flex";
   document.getElementById("patientName").value = appointment.patientName;
   document.getElementById("doctorName").value = appointment.doctorName;
   document.getElementById("hospitalName").value = appointment.hospitalName;
   document.getElementById("specialty").value = appointment.specialty;
   document.getElementById("date").value = appointment.date;
   document.getElementById("time").value = appointment.time;
   document.getElementById("reason").value = appointment.reason; 
   editIndex = index;
   console.log(editIndex);
});


    appointmentdisplay.appendChild(card);
  }); 

} 

const searchpatient = document.getElementById("patient-name"); 

searchpatient.addEventListener("input", function () {
  const appointments =
    JSON.parse(localStorage.getItem("appointmentdata")) || [];
  const searchText = searchpatient.value;

  const filteredAppointments = appointments.filter(function (appointment) {
    return appointment.patientName.includes(searchText);
  });
  displayAppointments(filteredAppointments);
});

const searchdoctor = document.getElementById("doctor-name");

searchdoctor.addEventListener("input", function () {
  const appointments =
    JSON.parse(localStorage.getItem("appointmentdata")) || [];

  const searchTextd = searchdoctor.value;

  const filtereddoctor = appointments.filter(function (appointment) {
    return appointment.doctorName.includes(searchTextd);
  });

  displayAppointments(filtereddoctor);

}); 



  const fromDate = document.getElementById("filterDate1");
  const toDate = document.getElementById("filterDate2"); 

  toDate.addEventListener("change", function () { 
     const appointments =
       JSON.parse(localStorage.getItem("appointmentdata")) || [];

     const from = fromDate.value;
     const to = toDate.value;

     const filteredDate = appointments.filter(function (appointment) {
       return appointment.date >= from && appointment.date <= to;
     });
     displayAppointments(filteredDate);
  });

   
  






const appointments = JSON.parse(localStorage.getItem("appointmentdata")) || [];
let editIndex = -1;
displayAppointments(appointments);
