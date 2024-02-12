const tiles = [];

function newTile() {
    let tile = {
        color: 0,
    }
}

function reset() {
    console.log("Reset");
    setup();
}

function drawRect(x, y, w, h, c) {
    ctx.beginPath();
    ctx.fillStyle = c;
    ctx.rect(x, y, w, h);
    ctx.fill();
    ctx.closePath();
}

function setup() {

}

function update() {
    
}

function render() {
    drawRect(0, 0, dspWidth, dspHeight, "#000");
    drawRect(0, 0, 30, 30, "#f00");
}

function frame() {
    update();
    render();
    window.requestAnimationFrame(frame);
}

setup()
frame()