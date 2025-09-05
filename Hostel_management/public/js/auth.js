// login.js
document.getElementById('loginForm')?.addEventListener('submit', function (e) {
  e.preventDefault();

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  if (!email || !password) {
    alert('Please fill in all fields');
    return;
  }

  fetch('http://localhost:3000/api/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log('Login response:', data);

      if (data.user) {
        // ✅ Save data to localStorage
        localStorage.setItem('role', data.user.role);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('isAuthenticated', 'true');

        // ✅ Redirect based on role
        if (data.user.role === 'manager') {
          window.location.href = './manager/dashboard.html';
        } else if (data.user.role === 'student') {
          window.location.href = './student/dashboard.html';
        } else {
          alert('Unknown user role.');
        }
      } else {
        alert('Invalid credentials');
      }
    })
    .catch((error) => {
      console.error('Login Error:', error);
      alert('There was an error logging in. Please try again.');
    });
});
