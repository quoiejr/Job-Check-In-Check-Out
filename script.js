// script.js

let checkInTime = null;
let checkOutTime = null;
let totalTimeWorked = 0;

function checkIn() {
  const employeeName = document.getElementById("employeeName").value;

  if (employeeName.trim() === "") {
    alert("Please enter your name.");
    return;
  }

  checkInTime = new Date();
  document.getElementById("checkInBtn").disabled = true;
  document.getElementById("checkOutBtn").disabled = false;
  document.getElementById("employeeName").disabled = true;
  alert(`Checked in at: ${checkInTime.toLocaleTimeString()}`);
}

function checkOut() {
  if (checkInTime === null) {
    alert("Please check in first.");
    return;
  }

  checkOutTime = new Date();
  const timeWorked = (checkOutTime - checkInTime) / 1000; // in seconds
  const hoursWorked = Math.floor(timeWorked / 3600);
  const minutesWorked = Math.floor((timeWorked % 3600) / 60);
  totalTimeWorked += hoursWorked + minutesWorked / 60;

  document.getElementById(
    "totalTime"
  ).textContent = `Total Time Worked: ${hoursWorked} hours ${minutesWorked} minutes`;

  document.getElementById("checkInBtn").disabled = false;
  document.getElementById("checkOutBtn").disabled = true;
  document.getElementById("employeeName").disabled = false;
  alert(`Checked out at: ${checkOutTime.toLocaleTimeString()}`);
  checkInTime = null;
}
