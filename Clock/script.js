
let time= new Date();
let seconds = time.getSeconds();
let minutes = time.getMinutes();
let hours = time.getHours()-12;
let hourDegrees;

hourDegrees = (hours * 30) + (minutes / 2);
document.getElementById("minute-hand").style.transform = `rotate(${minuteDegrees}deg)`;

        