console.log("JavaScript is working!");
const canvas = document.getElementById("ganesha");
const ctx = canvas.getContext("2d");


// Background
ctx.fillStyle = "#111";
ctx.fillRect(0, 0, 600, 600);


// ====================
// HEAD
// ====================

ctx.beginPath();
ctx.arc(300, 250, 130, 0, Math.PI * 2);

ctx.fillStyle = "#f28c28";
ctx.fill();


// ====================
// LEFT EAR
// ====================

ctx.beginPath();
ctx.ellipse(160, 250, 70, 100, 0, 0, Math.PI * 2);

ctx.fillStyle = "#f28c28";
ctx.fill();


// ====================
// RIGHT EAR
// ====================

ctx.beginPath();
ctx.ellipse(440, 250, 70, 100, 0, 0, Math.PI * 2);

ctx.fill();


// ====================
// LEFT EYE
// ====================

ctx.beginPath();
ctx.arc(250, 235, 10, 0, Math.PI * 2);

ctx.fillStyle = "#111";
ctx.fill();


// ====================
// RIGHT EYE
// ====================

ctx.beginPath();
ctx.arc(350, 235, 10, 0, Math.PI * 2);

ctx.fill();


// ====================
// TRUNK
// ====================

ctx.beginPath();

ctx.moveTo(300, 270);

ctx.bezierCurveTo(
    300, 330,
    350, 350,
    340, 410
);

ctx.bezierCurveTo(
    330, 450,
    280, 440,
    280, 400
);

ctx.strokeStyle = "#f28c28";
ctx.lineWidth = 45;
ctx.lineCap = "round";

ctx.stroke();


// ====================
// BODY
// ====================

ctx.beginPath();

ctx.ellipse(
    300,
    500,
    140,
    100,
    0,
    0,
    Math.PI * 2
);

ctx.fillStyle = "#f28c28";
ctx.fill();


// ====================
// CROWN
// ====================

ctx.beginPath();

ctx.moveTo(220, 130);
ctx.lineTo(250, 60);
ctx.lineTo(300, 110);
ctx.lineTo(350, 60);
ctx.lineTo(380, 130);

ctx.closePath();

ctx.fillStyle = "#ffd700";
ctx.fill();


// ====================
// TILAK
// ====================

ctx.beginPath();

ctx.arc(300, 190, 8, 0, Math.PI * 2);

ctx.fillStyle = "#d62828";
ctx.fill();