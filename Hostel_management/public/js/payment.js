const API_URL = "http://localhost:3000/api/manager/students";
const UPDATE_URL = "http://localhost:3000/api/payment";

document.addEventListener("DOMContentLoaded", fetchPayments);

function fetchPayments() {
  fetch(API_URL)
    .then((res) => res.json())
    .then((students) => {
      renderPaymentList(students);
    })
    .catch((err) => console.error("Error fetching payments:", err));
}

function renderPaymentList(students) {
  const list = document.getElementById("paymentList");
  list.innerHTML = "";

  students.forEach((student) => {
    const wrapper = document.createElement("div");
    wrapper.className = "payment-card";
    wrapper.innerHTML = `
      <p><strong>${student.name}</strong> (${student.email})</p>
      <label>Payment Status:</label>
      <select id="status-${student.student_id}">
        <option value="">Select Status</option>
        <option value="paid" ${student.payment_status === 'paid' ? 'selected' : ''}>Paid</option>
        <option value="unpaid" ${student.payment_status === 'unpaid' ? 'selected' : ''}>Unpaid</option>
      </select>
      <button onclick="handlePaymentStatusUpdate(${student.student_id})">Update</button>
      <hr />
    `;

    list.appendChild(wrapper);
  });
}

function handlePaymentStatusUpdate(studentId) {
  const select = document.getElementById(`status-${studentId}`);
  const status = select.value;

  if (!status) {
    alert("Please select a status before updating.");
    return;
  }

  fetch(`${UPDATE_URL}/${studentId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ payment_status: status }),
  })
    .then((res) => res.json())
    .then((data) => {
      alert(data.message || "Payment status updated!");
    })
    .catch((error) => console.error("Error updating payment status:", error));
}
