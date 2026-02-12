// bookingrecord.js
function loadBookings(){
  const storage = JSON.parse(localStorage.getItem("beach_bookings")) || [];
  const container = document.getElementById("recordsContainer");

  if(!container) return;

  if(storage.length === 0){
    container.innerHTML = '<div class="box" style="grid-column:1/-1">No bookings found</div>';
    return;
  }

  // build grid rows (each booking occupies 5 columns)
  let html = '';
  storage.forEach((b, i) => {
    html += `
      <div class="box">${escapeHtml(b.name || '')}</div>
      <div class="box">${escapeHtml(b.email || '')}</div>
      <div class="box">${escapeHtml(b.date || '')}</div>
      <div class="box">${escapeHtml(b.location || '')}</div>
      <div class="box"><button class="deleteBtn" onclick="deleteRecord(${i})">Delete</button></div>
      <button style="background:blue; color:white; border-radius:4px;"onclick="window.open('payment.html')">pay now</button>
    `;
  });

  container.innerHTML = html;
}

function deleteRecord(index){
  const storage = JSON.parse(localStorage.getItem("beach_bookings")) || [];
  storage.splice(index, 1);
  localStorage.setItem("beach_bookings", JSON.stringify(storage));
  loadBookings();
}

function clearAll(){
  if(confirm("Clear all bookings? This cannot be undone.")){
    localStorage.removeItem("beach_bookings");
    loadBookings();
  }
}

// small helper to prevent HTML injection if you later show raw values
function escapeHtml(str){
  if(!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// initial load
loadBookings();
