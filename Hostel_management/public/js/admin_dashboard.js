const API_URL = "http://localhost:3000/api/manager/students";

async function fetchStudents() {
  try {
    const response = await fetch(API_URL);
    const students = await response.json();

    populateTable(students);
  } catch (error) {
    console.error("Error fetching student data:", error);
  }
}

function populateTable(students) {
  const tableBody = document.querySelector("#studentsTable tbody");
  tableBody.innerHTML = "";

  students.forEach((student) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.student_id}</td>
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${student.phone}</td>
      <td>${student.department}</td>
      <td>${student.room_number || "N/A"}</td>
      <td>${student.payment_status || "Pending"}</td>
    `;

    tableBody.appendChild(row);
  });
}

fetchStudents();
