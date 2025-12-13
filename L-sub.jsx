#target photoshop

const step=5;

var curColor = app.foregroundColor;
var lab = curColor.lab;

if (lab.l > 0) {
    lab.l = lab.l - step;
    if (lab.l < 0) { lab.l = 0; }
    
    curColor.lab = lab;
    app.foregroundColor = curColor;
}