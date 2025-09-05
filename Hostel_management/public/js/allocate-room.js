// Populate room dropdown
window.addEventListener('DOMContentLoaded', () => {
    const roomSelect = document.getElementById('roomSelect');
    fetch('http://localhost:3000/api/manager/rooms')
      .then((res) => res.json())
      .then((rooms) => {
        roomSelect.innerHTML = '<option value="">Select Room</option>';
        rooms.forEach((room) => {
          roomSelect.innerHTML += `<option value="${room.room_number}">${room.room_number}</option>`;
        });
      })
      .catch((err) => {
        console.error('Error fetching rooms:', err);
        roomSelect.innerHTML = '<option value="">Failed to load rooms</option>';
      });
  });
  
  // Room Allocation
  document.getElementById('roomForm').addEventListener('submit', function (e) {
    e.preventDefault();
  
    const studentId = document.getElementById('studentId').value.trim();
    const roomNumber = document.getElementById('roomSelect').value;
    const messageBox = document.getElementById('allocationMessage');
  
    if (!studentId || !roomNumber) {
      messageBox.textContent = 'Please fill in all fields.';
      messageBox.style.color = 'red';
      return;
    }
  
    fetch('http://localhost:3000/api/manager/allocate-room', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ student_id: studentId, room_number: roomNumber })
    })
      .then((response) => response.json())
      .then((data) => {
        messageBox.textContent = data.message || 'Room allocation response received.';
        messageBox.style.color = data.message === 'Room allocated successfully' ? 'green' : 'red';
        if (data.message === 'Room allocated successfully') {
          document.getElementById('roomForm').reset();
        }
      })
      .catch((error) => {
        console.error('Error allocating room:', error);
        messageBox.textContent = 'An error occurred. Please try again.';
        messageBox.style.color = 'red';
      });
  });
  
  // Room Creation
  document.getElementById('createRoomForm').addEventListener('submit', function (e) {
    e.preventDefault();
  
    const newRoomNumber = document.getElementById('newRoomNumber').value.trim();
    const newRoomCapacity = document.getElementById('newRoomCapacity').value.trim();
    const messageBox = document.getElementById('createMessage');
  
    if (!newRoomNumber || !newRoomCapacity) {
      messageBox.textContent = 'Please fill in all fields.';
      messageBox.style.color = 'red';
      return;
    }
  
    fetch('http://localhost:3000/api/manager/create-room', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ room_number: newRoomNumber, capacity: newRoomCapacity })
    })
      .then((response) => response.json())
      .then((data) => {
        messageBox.textContent = data.message || 'Room creation response received.';
        messageBox.style.color = data.message.includes('successfully') ? 'green' : 'red';
        if (data.message.includes('successfully')) {
          document.getElementById('createRoomForm').reset();
        }
      })
      .catch((error) => {
        console.error('Error creating room:', error);
        messageBox.textContent = 'An error occurred. Please try again.';
        messageBox.style.color = 'red';
      });
  });
  