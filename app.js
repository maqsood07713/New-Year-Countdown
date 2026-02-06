const dayE1 = document.getElementById("days");    
const hourE1 = document.getElementById("hours");    
const minuteE1 = document.getElementById("minutes");    
const secondE1 = document.getElementById("seconds");    

const currentYear = new Date().getFullYear();
const newYearTime = new Date(`Jan 1, ${currentYear + 1} 00:00:00`).getTime();

function updateCountdown(){
  const now = new Date().getTime();
  let gap = newYearTime - now;

  if (gap < 0) {
    gap = 0;
  }

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const d = Math.floor(gap / day);
  const h = Math.floor((gap % day) / hour);
  const m = Math.floor((gap % hour) / minute);
  const s = Math.floor((gap % minute) / second);

  dayE1.innerText = d;
  hourE1.innerText = h;
  minuteE1.innerText = m;
  secondE1.innerText = s;
}

setInterval(updateCountdown, 1000);
updateCountdown();
