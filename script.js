
// Simple navigation & interactions
function go(to){ window.location.href = to; }

function validateLogin(e){
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const pwd = document.getElementById('login-pass').value.trim();
  if(!email || !pwd){ alert('Please enter email and password'); return false; }
  // simulate login success
  go('gas-option.html');
}

function validateRegister(e){
  e.preventDefault();
  const name = document.getElementById('r-name').value.trim();
  const email = document.getElementById('r-email').value.trim();
  if(!name || !email){ alert('Please fill required fields'); return false; }
  go('gas-option.html');
}

let selectedGas = null;
function selectGas(id){
  document.querySelectorAll('.gas-card').forEach(c=>c.classList.remove('selected'));
  const el = document.getElementById(id);
  el.classList.add('selected');
  selectedGas = id;
}

function proceedBooking(){
  if(!selectedGas){ alert('Please select a gas option'); return; }
  // store selection in localStorage to show on next page
  localStorage.setItem('selectedGas', selectedGas);
  go('booking.html');
}

function loadBooking(){
  const sel = localStorage.getItem('selectedGas') || 'domestic';
  document.getElementById('sel-gas').textContent = sel.replace('-',' ').toUpperCase();
}

function proceedPayment(){
  // basic validation
  const name = document.getElementById('card-name').value.trim();
  if(!name){ alert('Enter card holder name'); return; }
  // simulate payment loading effect
  document.getElementById('pay-btn').disabled = true;
  document.getElementById('pay-btn').textContent = 'Processing...';
  setTimeout(()=>{ go('success.html'); }, 1400);
}

function showSuccess(){
  // generate booking id
  const id = 'BK'+Math.floor(Math.random()*900000+100000);
  document.getElementById('booking-id').textContent = id;
}
