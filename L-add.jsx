//target photoshop

const step=5;

var curColor = app.foregroundColor;
var lab = curColor.lab;


if (lab.l < 100) {
    lab.l = lab.l + step;
    if (lab.l > 100) { lab.l = 100; }
    
    // Apply back to foreground
    curColor.lab = lab;
    app.foregroundColor = curColor;
}