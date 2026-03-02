
const canvas = document.getElementById("bg-lines");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function drawGoldenLines(count = 50) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < count; i++) {
    const x = Math.random() * canvas.width;
    const y1 = Math.random() * canvas.height;
    const y2 = y1 + Math.random() * 200 + 20;

    ctx.beginPath();
    ctx.moveTo(x, y1);
    ctx.lineTo(x, y2);
    ctx.strokeStyle = "rgba(255, 215, 0, 0.15)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

drawGoldenLines();

function generateFields() {
  const subjectsCount = document.getElementById("subjects").value;
  const container = document.getElementById("subjectsContainer");
  const form = document.getElementById("gradesForm");

  container.innerHTML = ""; 

  for (let i = 0; i < subjectsCount; i++) {
    const div = document.createElement("div");
    div.innerHTML = `
      <label>Subject ${i + 1} - Result:</label>
      <input type="number" min="0" max="100" step="0.01" name="result${i}" required>
      <label>Subject ${i + 1} - Hours:</label>
      <input type="number" min="1" step="1" name="hours${i}" required>
    `;
    container.appendChild(div);
  }

  form.style.display = "block";
}

document.getElementById("gradesForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const subjectsCount = document.getElementById("subjects").value;
  let totalDegrees = 0;
  let totalHours = 0;

  for (let i = 0; i < subjectsCount; i++) {
    const res = parseFloat(document.querySelector(`[name="result${i}"]`).value);
    const hour = parseInt(document.querySelector(`[name="hours${i}"]`).value);
    totalDegrees += res * hour;
    totalHours += hour;
  }

const GPA = totalDegrees / totalHours;
const GPArounded = GPA.toFixed(2);

let grade = "";

if (GPA < 1) grade = "F";
else if (GPA < 1.5) grade = "D-";
else if (GPA < 2) grade = "D";
else if (GPA < 2.2) grade = "D+";
else if (GPA < 2.4) grade = "C-";
else if (GPA < 2.6) grade = "C";
else if (GPA < 2.8) grade = "C+";
else if (GPA < 3) grade = "B";
else if (GPA < 3.2) grade = "B+";
else if (GPA < 3.4) grade = "A-";
else if (GPA < 3.7) grade = "A";
else grade = "A+";

document.getElementById("result").innerHTML = `
  🎉 Your GPA is: <strong>${GPArounded}</strong><br>
  🏅 Your grade is: <strong>${grade}</strong>
`;

});
