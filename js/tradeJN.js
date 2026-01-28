let currentMonth = 2; // March (0-based)
let currentYear = 2026; 
let selectedDate = null;

let grid, title,modal;
let netInput , modalDate , capitalInput , symbolInput , emotionInput, withdrawInput;

document.addEventListener('DOMContentLoaded',()=>{
  

  grid = document.getElementById('calendarGrid');
  title = document.getElementById('monthTitle');
  modal = document.getElementById('tradeModal');
  netInput = document.getElementById('netInput');
  modalDate = document.getElementById('modalDate');
  capitalInput = document.getElementById('capitalInput');
  symbolInput  = document.getElementById('symbolInput');
  emotionInput = document.getElementById('emotionInput');
  withdrawInput = document.getElementById('withdrawInput');

  renderCalendar();
  setTimeout(renderCalendar,0);
  
});


function backMenu(){
  window.location.href = 'menu.html';
}

function getData(){
  return JSON.parse(localStorage.getItem('tradeData')) || {};
}

function saveData(data){
  localStorage.setItem('tradeData', JSON.stringify(data));
}

function renderCalendar(){
  if(!grid || !title) return;

  grid.innerHTML = '';

  title.textContent = new Date(currentYear, currentMonth)
    .toLocaleString('en-US',{ month:'long', year:'numeric' });

  const firstDay   = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const data = getData();

  // ช่องว่างก่อนวันแรก
  for(let i = 0; i < firstDay; i++){
    grid.appendChild(document.createElement('div'));
  }

  // วันในเดือน
  for(let d = 1; d <= daysInMonth; d++){
    const key = `${currentYear}-${String(currentMonth + 1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    const value = Number(data[key]?.net || 0);

    let netClass = 'zero';
    if(value > 0) netClass = 'plus';
    if(value < 0) netClass = 'minus';

    const day = document.createElement('div');
    day.className = 'day';

    day.innerHTML = `
      <div class="date">${d}</div>
      <div class="net ${netClass}">
        ${value > 0 ? '+$' : '$'}${value.toFixed(2)}
      </div>
    `;

    day.onclick = () => openModal(key);
    grid.appendChild(day);
  }
}

function prevMonth(){
  currentMonth--;
  if(currentMonth < 0){ currentMonth = 11; currentYear--; }
  renderCalendar();
}

function nextMonth(){
  currentMonth++;
  if(currentMonth > 11){ currentMonth = 0; currentYear++; }
  renderCalendar();
}

function openModal(date){
  selectedDate = date;
  const data = getData();
  const day = data[date] || {};

  modalDate.textContent = date;
  capitalInput.value = day.capital || '';
  symbolInput.value  = day.symbol || '';
  netInput.value     = day.net || '';
  withdrawInput.value = day.withdraw || '';
  emotionInput.value = day.emotion || '';


  modal.classList.remove('hidden');
}
function closeModal(){
  modal.classList.add('hidden');
}

function saveTrade(){
  const data = getData();

  data[selectedDate] = {
    capital: Number(capitalInput.value || 0),
    symbol: symbolInput.value.trim(),
    net: Number(netInput.value || 0),
    withdraw: Number(withdrawInput.value || 0),
    emotion: emotionInput.value
  };

  saveData(data);
  closeModal();
  renderCalendar();
}
