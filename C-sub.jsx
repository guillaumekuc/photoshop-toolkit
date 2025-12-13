#target photoshop
var curColor = app.foregroundColor;
var lab = curColor.lab;

var a = lab.a;
var b = lab.b;

// 1. Calculate current Chroma
var currentChroma = Math.sqrt((a*a) + (b*b));

// 2. Step size
var step = 10;

if (currentChroma > 0) {
    // 3. Calculate new Chroma (Prevent going below zero, which would flip Hue)
    var newChroma = currentChroma - step;
    if (newChroma < 0) { newChroma = 0; }
    
    // 4. Calculate Ratio (Avoid divide by zero)
    var ratio = 0;
    if (currentChroma > 0) {
        ratio = newChroma / currentChroma;
    }
    
    // 5. Apply
    lab.a = a * ratio;
    lab.b = b * ratio;
    
    curColor.lab = lab;
    app.foregroundColor = curColor;
}