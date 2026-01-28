function goTrade(){
    window.location.href = 'tradeJN.html';
}
function goChart(){
    window.location.href = 'chart.html';
}
function toggleVersion(){
    document.getElementById("versionBox")
        .classList.toggle("hidden");
}

function loadSummary(){
  const data = JSON.parse(localStorage.getItem('tradeData')) || {};

  let capital = 0;
  let profit = 0;
  let loss = 0;
  let withdraw = 0;

  const dates = Object.keys(data).sort();

  dates.forEach(d=>{
    const day = data[d];

    if(day.capital) capital = day.capital; // ใช้ทุนล่าสุด
    if(day.net > 0) profit += day.net;
    if(day.net < 0) loss += Math.abs(day.net);
    withdraw += Number(day.withdraw || 0);
  });

  const netPL = profit - loss;
  const balance = capital + netPL - withdraw;

  document.getElementById('capital').textContent = `$${capital.toFixed(2)}`;
  document.getElementById('profit').textContent = `+$${profit.toFixed(2)}`;
  document.getElementById('loss').textContent = `-$${loss.toFixed(2)}`;
  document.getElementById('withdraw').textContent = `-$${withdraw.toFixed(2)}`;
  document.getElementById('net').textContent = `$${netPL.toFixed(2)}`;
  document.getElementById('balance').textContent = `$${balance.toFixed(2)}`;
}

function openReset(){
  document.getElementById('resetModal').classList.add('show');
  document.getElementById('resetPin').value = '';
  document.getElementById('pinError').textContent = '';
}

function closeReset(){
  document.getElementById('resetModal').classList.remove('show');
}

function confirmReset(){
  const pin = document.getElementById('resetPin').value;
  const err = document.getElementById('pinError');

  if(pin === DELETE_PIN){
    localStorage.removeItem('tradeData');
    loadSummary();
    closeReset();
  }else{
    err.textContent = 'Invalid PIN';
  }
}


document.addEventListener('keydown', e => {
  const modal = document.getElementById('resetModal');
  if (!modal.classList.contains('show')) return;

  if (e.key === 'Enter') {
    confirmReset();
  }
});