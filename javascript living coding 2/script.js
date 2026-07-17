
const canvas = document.getElementById('skyCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();


class Plane {
  constructor() {
    this.reset();
    this.x = Math.random() * canvas.width;
  }

  reset() {
    this.x = -100; 
    this.y = Math.random() * (canvas.height * 0.7);
    this.speed = Math.random() * 1.5 + 0.8;
    this.scale = Math.random() * 0.4 + 0.3; 
    this.opacity = Math.random() * 0.4 + 0.2; 
  }

  update() {
    this.x += this.speed;
    if (this.x > canvas.width + 100) {
      this.reset();
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.scale(this.scale, this.scale);
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;

    // Canvas Vector drawing for clean geometric plane shape
    ctx.beginPath();
    ctx.moveTo(0, 0);                 // Nose
    ctx.lineTo(20, 8);                // Front fuselage
    ctx.lineTo(25, 30);               // Lower Main Wing
    ctx.lineTo(33, 30);
    ctx.lineTo(28, 8);                // Mid fuselage
    ctx.lineTo(55, 8);                // Rear fuselage
    ctx.lineTo(62, 20);               // Tail wing
    ctx.lineTo(67, 20);
    ctx.lineTo(64, 0);                // Tail peak
    ctx.lineTo(67, -20);              // Tail bottom wing
    ctx.lineTo(62, -20);
    ctx.lineTo(55, -8);
    ctx.lineTo(28, -8);
    ctx.lineTo(33, -30);              // Top Main wing
    ctx.lineTo(25, -30);
    ctx.lineTo(20, -8);
    ctx.closePath();
    ctx.fill();

    // Jetstream trails
    ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity * 0.3})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, 2);
    ctx.lineTo(-80, 2);
    ctx.moveTo(-5, -2);
    ctx.lineTo(-65, -2);
    ctx.stroke();

    ctx.restore();
  }
}

// Background Cloud Blueprint
class Cloud {
  constructor() {
    this.reset();
    this.x = Math.random() * canvas.width;
  }

  reset() {
    this.x = -250;
    this.y = Math.random() * canvas.height;
    this.speed = Math.random() * 0.3 + 0.1;
    this.radius = Math.random() * 40 + 20;
    this.opacity = Math.random() * 0.06 + 0.02;
  }

  update() {
    this.x += this.speed;
    if (this.x > canvas.width + 250) {
      this.reset();
    }
  }

  draw() {
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.arc(this.x + this.radius * 0.6, this.y - this.radius * 0.4, this.radius * 0.8, 0, Math.PI * 2);
    ctx.arc(this.x + this.radius * 1.2, this.y, this.radius * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Instantiate Assets
const planesArray = Array.from({ length: 4 }, () => new Plane());
const cloudsArray = Array.from({ length: 6 }, () => new Cloud());

// Active Draw Loop
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  cloudsArray.forEach(cloud => { cloud.update(); cloud.draw(); });
  planesArray.forEach(plane => { plane.update(); plane.draw(); });

  requestAnimationFrame(animate);
}
animate();


// ==========================================
// CALCULATOR CORE LOGIC
// ==========================================
document.getElementById('japaForm').addEventListener('submit', function(e) {
  e.preventDefault();

  let canadaTarget = 25000000;
  let ukTarget = 20000000;

  const country = document.getElementById('country').value;
  const currentSavings = parseFloat(document.getElementById('currentSavings').value) || 0;
  const monthlySavings = parseFloat(document.getElementById('monthlySavings').value) || 1;

  let target = country === 'canada' ? canadaTarget : ukTarget;

  // --- Task A ---
  let amountNeeded = target - currentSavings;
  let monthsNeeded = 0;
  let statusMessage = "";
  let badgeClass = "";

  if (amountNeeded <= 0) {
    amountNeeded = 0;
    monthsNeeded = 0;
    statusMessage = "You don ready! Japa don land. ✈️";
    badgeClass = "ready";
  } else {
    monthsNeeded = Math.ceil(amountNeeded / monthlySavings);
    if (monthsNeeded <= 12) {
      statusMessage = "Feasible within a year! ⏳";
      badgeClass = "feasible";
    } else {
      statusMessage = "You need more time and more hustle. 💪";
      badgeClass = "hustle";
    }
  }

  document.getElementById('statusBadge').className = `badge ${badgeClass}`;
  document.getElementById('statusBadge').innerText = statusMessage;
  document.getElementById('gapAmount').innerText = `₦${amountNeeded.toLocaleString()}`;
  document.getElementById('monthsNeeded').innerText = `${monthsNeeded} Month${monthsNeeded !== 1 ? 's' : ''}`;
  document.getElementById('statusCard').classList.remove('hidden');

  // --- Task B ---
  const trackerBody = document.getElementById('trackerBody');
  const successBanner = document.getElementById('successMessage');
  trackerBody.innerHTML = ""; 
  successBanner.classList.add('hidden');

  let runningTotal = currentSavings;
  let currentMonth = 0;
  let targetHit = runningTotal >= target;

  while (runningTotal < target && currentMonth < 60) {
    currentMonth++;
    runningTotal += monthlySavings;

    let row = document.createElement('tr');
    row.innerHTML = `
      <td>Month ${currentMonth}</td>
      <td><strong>₦${runningTotal.toLocaleString()}</strong></td>
    `;
    trackerBody.appendChild(row);

    if (runningTotal >= target) {
      targetHit = true;
    }
  }

  if (targetHit || currentSavings >= target) {
    successBanner.classList.remove('hidden');
  }

  document.getElementById('trackerCard').classList.remove('hidden');
  
});