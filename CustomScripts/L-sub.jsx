#target photoshop

// Configuration
const totalSteps = 10;
const maxVal = 100;
const stepSize = maxVal / totalSteps;

// Get Current Color
var curColor = app.foregroundColor;
var lab = curColor.lab;

// LOGIC:
// 1. Find the closest step index.
var closestIndex = Math.round(lab.l / stepSize);

// 2. Target the PREVIOUS step from that anchor.
//    (If L=26, closest is 3. We jump to 2, effectively skipping 25).
var targetIndex = closestIndex - 1;

// 3. Calculate new L
var newL = targetIndex * stepSize;

// 4. Clamp to 0
if (newL < 0) { newL = 0; }

// Apply only if valid
if (lab.l > 0) {
    lab.l = newL;
    curColor.lab = lab;
    app.foregroundColor = curColor;
}