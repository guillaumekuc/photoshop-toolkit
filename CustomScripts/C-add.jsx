#target photoshop
var curColor = app.foregroundColor;
var lab = curColor.lab;

var a = lab.a;
var b = lab.b;

// 1. Calculate current Saturation (Chroma) - Distance from center
var currentChroma = Math.sqrt((a*a) + (b*b));

// 2. Define the absolute step size (How much "paint" to add)
var step = 10; 

// 3. Handle the "Pure Grey" edge case
if (currentChroma < 0.1) {
    // If color is pure grey (0,0), we can't saturate because there is no hue angle.
    // Ideally, do nothing, or default to Red. We will choose to do nothing.
} else {
    // 4. Calculate the new target Chroma
    var newChroma = currentChroma + step;
    
    // 5. Calculate the scaling ratio
    var ratio = newChroma / currentChroma;
    
    // 6. Apply ratio to a and b
    lab.a = a * ratio;
    lab.b = b * ratio;

    // 7. Clamp values to Lab boundaries (-128 to 127)
    if (lab.a > 127) lab.a = 127;
    if (lab.a < -128) lab.a = -128;
    if (lab.b > 127) lab.b = 127;
    if (lab.b < -128) lab.b = -128;

    curColor.lab = lab;
    app.foregroundColor = curColor;
}