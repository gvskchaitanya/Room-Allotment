document.addEventListener('DOMContentLoaded', function () {
  const user = JSON.parse(localStorage.getItem('user')); // Get user object from localStorage
  const userId = user?.user_id; // Safely get student_id

  if (!userId) {
    alert('Student ID not found. Please login again.');
    window.location.href = 'login.html'; // Redirect to login if user is not authenticated
    return;
  }

   // Logout button handler
   const logoutBtn = document.getElementById('logoutBtn');
   if (logoutBtn) {
     logoutBtn.addEventListener('click', function () {
       if (confirm('Are you sure you want to logout?')) {
         localStorage.removeItem('user');
         window.location.href = '../login.html';
       }
     });
   }

  // Fetch student profile data from the server
  fetch(`http://localhost:3000/api/student/profile?user_id=${userId}`)
    .then((response) => response.json())
    .then((data) => {
      // Update the UI with the student data
      document.getElementById('studentName').textContent = data.name || 'N/A';
      document.getElementById('studentEmail').textContent = data.email || 'N/A';
      document.getElementById('roomNumber').textContent = data.room_number || 'Not allocated';
      document.getElementById('paymentStatus').textContent = data.payment_status || 'Not paid';
      
      // Pre-fill the profile update fields
      document.getElementById('studentPhone').value = data.phone || '';
      document.getElementById('studentDepartment').value = data.department || '';
    })
    .catch((error) => {
      console.error('Failed to fetch profile:', error);
      alert('There was an error loading the student profile.');
    });
});

// Handle profile update
function updateProfile() {
  const user = JSON.parse(localStorage.getItem('user'));
  const userId = user?.user_id;
  const phone = document.getElementById('studentPhone').value.trim();
  const department = document.getElementById('studentDepartment').value.trim();

  if (!phone || !department) {
    alert('Please fill in all fields');
    return;
  }

  fetch('http://localhost:3000/api/student/update-profile', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      user_id: userId,  // ensure that the key matches the backend code
      phone,
      department
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      alert(data.message || 'Profile updated successfully!');
    })
    .catch((error) => {
      console.error('Failed to update profile:', error);
      alert('There was an error updating the profile.');
    });
}
