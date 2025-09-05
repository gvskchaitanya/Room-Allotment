document.getElementById('registerForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
  
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim(); // ✅ fixed id
    const password = document.getElementById('regPass').value.trim();
    const role = document.getElementById('regRole').value.trim();
  
    if (!name || !email || !password || !role) {
      alert("Please fill all fields.");
      return;
    }
  
    fetch('http://localhost:3000/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password, role }),
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Registration failed');
        }
        return response.json();
      })
      .then(() => {
        alert(`Registered successfully for ${role}: ${email}`);
        window.location.href = "login.html";
      })
      .catch(error => {
        console.error('Error:', error);
        alert("Registration failed. Please try again.");
      });
  });
  