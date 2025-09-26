// Add numbers 1 to 12 on the clock
const clock = document.getElementById('clock');
for (let i = 1; i <= 12; i++) {
    const number = document.createElement('div');
    number.className = 'number';
    number.innerText = i;

    const angle = (i * 30 - 90) * (Math.PI / 180);
    const radius = 130;
    const x = 150 + radius * Math.cos(angle);
    const y = 150 + radius * Math.sin(angle);

    number.style.left = `${x}px`;
    number.style.top = `${y}px`;

    clock.appendChild(number);
}

// Function to update the clock hands
function updateClock() {
    const now = new Date();

    const sec = now.getSeconds();
    const min = now.getMinutes();
    const hr = now.getHours();

    const secDeg = sec * 6;
    const minDeg = min * 6 + sec * 0.1;
    const hrDeg = (hr % 12) * 30 + min * 0.5;

    document.getElementById('second-hand').style.transform = `translateX(-50%) rotate(${secDeg}deg)`;
    document.getElementById('minute-hand').style.transform = `translateX(-50%) rotate(${minDeg}deg)`;
    document.getElementById('hour-hand').style.transform = `translateX(-50%) rotate(${hrDeg}deg)`;
}

setInterval(updateClock, 1000);
updateClock(); // Initial call
