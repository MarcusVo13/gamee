

let bgLayer;      // sky gradient, drawn once
let clouds = [];

function initArt() {
    //
    bgLayer = createGraphics(width, height);
    const top = color("#7EC8F2");
    const bottom = color("#DDF3FF");
    bgLayer.noStroke();
    for (let y = 0; y < height; y++) {
        bgLayer.fill(lerpColor(top, bottom, y / height));
        bgLayer.rect(0, y, width, 1);
    }

    clouds = [];
    for (let i = 0; i < 7; i++) {
        clouds.push(makeCloud(random(height)));
    }
}

function makeCloud(y) {
    return {
        x: random(-60, width),
        y: y,
        s: random(0.6, 1.3),        // size
        drift: random(0.1, 0.35)    // slow sideways movement
    };
}

// clouds  slower than platforms
function scrollBackground(dy) {
    for (const c of clouds) {
        c.y += dy * 0.3;
        if (c.y > height + 40) {
            Object.assign(c, makeCloud(-40));
        }
    }
}

function drawBackground() {
    image(bgLayer, 0, 0);

    noStroke();
    for (const c of clouds) {
        c.x += c.drift;
        if (c.x > width + 80) {
            c.x = -80;
        }
        drawCloud(c.x, c.y, c.s);
    }
}

function drawCloud(x, y, s) {
    fill(255, 255, 255, 200);
    ellipse(x, y, 70 * s, 30 * s);
    ellipse(x + 25 * s, y - 10 * s, 50 * s, 35 * s);
    ellipse(x - 22 * s, y - 4 * s, 40 * s, 26 * s);
}
