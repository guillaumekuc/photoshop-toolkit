#target photoshop

var curColor = app.foregroundColor;
var lab = curColor.lab;

var a = lab.a;
var b = lab.b;

// 1. Define Step Angle (in Degrees)
var degrees = -15; // Counter-Clockwise (Cooler)

// 2. Convert to Radians (required for Math.cos/sin)
var radians = degrees * (Math.PI / 180);

// 3. Apply Rotation Matrix
// This mathematical operation inherently handles the 360-degree cycle.
// As the coordinates (a, b) rotate, they wrap around the a*b* plane.
var new_a = (a * Math.cos(radians)) - (b * Math.sin(radians));
var new_b = (a * Math.sin(radians)) + (b * Math.cos(radians));

lab.a = new_a;
lab.b = new_b;

curColor.lab = lab;
app.foregroundColor = curColor;