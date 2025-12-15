#target photoshop

// Configuration
const totalSteps = 10;
const maxVal = 100;
const stepSize = maxVal / totalSteps; // ~8.333

// Get Current Color
var curColor = app.foregroundColor;
var lab = curColor.lab;

// LOGIC:
// 1. Find which step index is CLOSEST to where we are now.
//    (e.g. if L=26, closest is step 3 (25.0). If L=29, closest is still 3).
var closestIndex = Math.round(lab.l / stepSize);

// 2. Target the NEXT step up from that closest anchor.
//    (Skipping the anchor itself to avoid tiny, useless changes).
var targetIndex = closestIndex + 1;

// 3. Calculate new L
var newL = targetIndex * stepSize;

// 4. Clamp to 100
if (newL > 100) { newL = 100; }

// Apply only if valid
if (lab.l < 100) {
    lab.l = newL;
    curColor.lab = lab;
    app.foregroundColor = curColor;
}