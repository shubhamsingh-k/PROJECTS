const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Mouse
const mouse = {
    x: canvas.width / 2,
    y: canvas.height / 2
};

window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// Body segments
const segments = [];
const count = 25;
const gap = 12;

for (let i = 0; i < count; i++) {
    segments.push({
        x: mouse.x - i * gap,
        y: mouse.y
    });
}

// Update
function update() {

    // First segment follows mouse
    segments[0].x += (mouse.x - segments[0].x) * 0.15;
    segments[0].y += (mouse.y - segments[0].y) * 0.15;

    // Every other segment follows the previous one
    for (let i = 1; i < segments.length; i++) {

        const current = segments[i];
        const previous = segments[i - 1];

        const dx = previous.x - current.x;
        const dy = previous.y - current.y;

        const angle = Math.atan2(dy, dx);

        current.x = previous.x - Math.cos(angle) * gap;
        current.y = previous.y - Math.sin(angle) * gap;
    }
}

// Draw
function draw() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw each segment
    for (let i = 0; i < segments.length; i++) {

        const segment = segments[i];

        const radius = Math.max(3, 10 - i * 0.25);

        ctx.beginPath();

        ctx.arc(
            segment.x,
            segment.y,
            radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#222";
        ctx.fill();

        ctx.strokeStyle = "#888";
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // Mouse/head
    ctx.beginPath();

    ctx.arc(
        segments[0].x,
        segments[0].y,
        13,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#333";
    ctx.fill();

    ctx.strokeStyle = "white";
    ctx.stroke();
}

// Animation
function animate() {

    update();
    draw();

    requestAnimationFrame(animate);
}

animate();


// Resize
window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});