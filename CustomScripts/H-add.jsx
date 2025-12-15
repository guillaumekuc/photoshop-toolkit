#target photoshop
var curColor = app.foregroundColor;
var lab = curColor.lab;

var a = lab.a;
var b = lab.b;

// 1. Define Step Angle
var degrees = 15; // Clockwise (Warmer)

// 2. Convert to Radians
var radians = degrees * (Math.PI / 180);

// 3. Apply Rotation Matrix
var new_a = (a * Math.cos(radians)) - (b * Math.sin(radians));
var new_b = (a * Math.sin(radians)) + (b * Math.cos(radians));

lab.a = new_a;
lab.b = new_b;

curColor.lab = lab;
app.foregroundColor = curColor;