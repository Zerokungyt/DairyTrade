let chart;
let lineChart;
let currentMonth;
let currentYear;

function backMenu(){
  window.location.href = "menu.html";
}

function getData(){
  return JSON.parse(localStorage.getItem("tradeData")) || {};
}

function initDate(){
  const now = new Date();
  currentMonth = now.getMonth(); // 0-based
  currentYear  = now.getFullYear();
}

function getDailyNetData(){
  const data = getData();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const labels = [];
  const values = [];

  for(let d = 1; d <= daysInMonth; d++){
    const key = `${currentYear}-${String(currentMonth + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const net = Number(data[key]?.net || 0);

    labels.push(d.toString());
    values.push(net);
  }

  return { labels, values };
}
function loadChart(){
  if(currentMonth === undefined) initDate();

  const title = new Date(currentYear, currentMonth)
    .toLocaleString("en-US",{month:"long",year:"numeric"});
  document.getElementById("monthTitle").textContent = title;

  let profit = 0;
  let loss = 0;

  const data = getData();

  for(const key in data){
    const [yy, mm] = key.split("-").map(Number);

    if(yy === currentYear && mm === currentMonth + 1){
      const net = data[key].net || 0;
      if(net > 0) profit += net;
      if(net < 0) loss += Math.abs(net);
    }
  }

  document.getElementById("profit").textContent = "+$" + profit.toFixed(2);
  document.getElementById("loss").textContent   = "-$" + loss.toFixed(2);
  document.getElementById("net").textContent    =
    "$" + (profit - loss).toFixed(2);

  renderPie(profit, loss);
  renderLineChart();
}

function renderPie(profit, loss){
  const ctx = document.getElementById("pieChart");

  if(chart) chart.destroy();

  chart = new Chart(ctx,{
    type:"doughnut",
    data:{
      labels:["Profit","Loss"],
      datasets:[{
        data:[profit,loss],
        backgroundColor:["#4cff9a","#ff5f5f"]
      }]
    },
    options:{
        cutout:'50%',
      plugins:{
        legend:{
          labels:{
            color:"#fff",
            font:{ size:14 }
          }
        }
      }
    }
  });
}

function renderLineChart(){
  const ctx = document.getElementById("lineChart");
  if(!ctx) return;

  const { labels, values } = getDailyNetData();

  if(lineChart) lineChart.destroy();

  lineChart = new Chart(ctx,{
    type: "line",
    data:{
      labels,
      datasets:[{
        label: "Daily Net P/L",
        data: values,
        tension: 0.4,
        borderWidth: 3,
        borderColor: "#6a6aff",
        pointRadius: 4,
        pointBackgroundColor: "#fff",
        fill: false
      }]
    },
    options:{
      responsive: true,
      plugins:{
        legend:{
          labels:{
            color:"#fff"
          }
        }
      },
      scales:{
        x:{
          ticks:{ color:"#aaa" },
          grid:{ color:"rgba(255,255,255,0.05)" }
        },
        y:{
          ticks:{ color:"#aaa" },
          grid:{ color:"rgba(255,255,255,0.05)" }
        }
      }
    }
  });
}



function prevMonth(){
  currentMonth--;
  if(currentMonth < 0){
    currentMonth = 11;
    currentYear--;
  }
  loadChart();

}

function nextMonth(){
  currentMonth++;
  if(currentMonth > 11){
    currentMonth = 0;
    currentYear++;
  }
  loadChart();
}

document.addEventListener("DOMContentLoaded",loadChart);
