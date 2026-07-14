const buttoncancel = document.getElementById("cancelbutton");
const appointment = document.getElementById("bookappoinment");
const model = document.getElementById("appoinmentmodel"); 

const currentDate = document.querySelector(".da");

currentDate.value = new Date().toISOString().split("T")[0];


appointment.addEventListener("click",function()
{
   model.style.display="flex";
});

buttoncancel.addEventListener("click",function()
{
    model.style.display="none";
})
 

const form = document.querySelector("form");


form.addEventListener("submit", function (data) {
  data.preventDefault(); 
  const patientName = document.getElementById("patientName").value;
  const doctorName = document.getElementById("doctorName").value;
  const hospitalName = document.getElementById("hospitalName").value;
  const specialty = document.getElementById("specialty").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const reason = document.getElementById("reason").value; 

  const appointmentdata = {
    patientName: patientName,
    doctorName: doctorName,
    hospitalName: hospitalName,
    specialty: specialty,
    date: date,
    time: time,
    reason: reason,
  }; 

  let appointmentvalues = JSON.parse(localStorage.getItem("appointmentdata") )|| [];

  appointmentvalues.push(appointmentdata);

  localStorage.setItem("appointmentdata", JSON.stringify(appointmentvalues));
  model.style.display = "none";
  form.reset();

}); 

const cal = JSON.parse(localStorage.getItem("appointmentdata")) || [];

cal.forEach(function (appointment) {
  const day = appointment.date.split("-")[2]; 
  const dayBox = document.querySelector(`[data-day="${Number(day)}"]`);

  dayBox.innerHTML += `
<div class="appointment-event">
    ${appointment.patientName}
</div>
`;
});











 


 


