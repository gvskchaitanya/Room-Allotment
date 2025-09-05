document.getElementById('roomForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        const student = e.target[0].value;
        const room = e.target[1].value;
        localStorage.setItem(`room_${student}`, room);
        alert(`Room ${room} allocated to Student ${student}`);
      });
      
      window.addEventListener('DOMContentLoaded', () => {
        const tableBody = document.querySelector('#checkinRecords tbody');
        if (tableBody) {
          for (let key in localStorage) {
            if (key.startsWith('room_')) {
              const student = key.split('_')[1];
              const room = localStorage.getItem(key);
              tableBody.innerHTML += `<tr><td>${student}</td><td>${room}</td><td>Checked In</td></tr>`;
            }
          }
        }
      });
      