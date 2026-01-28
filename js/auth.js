const ACCESS_CODE = "Lukinn";   // รหัสเข้าเว็บ
const DELETE_PIN  = "435179";        // PIN


function login(){
  const pass = document.getElementById('password').value;
  const err  = document.getElementById('error');

  if(pass === ACCESS_CODE){
    localStorage.setItem('loggedIn','true');
    window.location.href = 'menu.html';
    
  }else{
    err.textContent = "Access Denied";
  }
}

function logout(){
    localStorage.removeItem('loggedIn');
    window.location.href='index.html';

}

// all pages
function checkAuth(){
  if(localStorage.getItem('loggedIn') !== 'true'){
    window.location.href = 'index.html';
  }
}

// cf delete
function confirmDelete(){
  const pin = prompt("Enter PIN to confirm deletion");
  if(pin === DELETE_PIN){
    return true;
  }else{
    alert("Invalid PIN");
    return false;
  }
}

document.addEventListener('DOMContentLoaded',()=>{
    const input = document.getElementById('password');
    if(input){
        input.addEventListener('keydown',e=>{
            if(e.key === 'Enter'){
                login();
            }
        });
    }
});


