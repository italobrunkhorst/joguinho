export class Particle {

    constructor(x, y, color = "#ff9933") {

        this.x = x;
        this.y = y;

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;

        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        this.size = Math.random() * 4 + 2;

        this.life = 40;
        this.color = color;
    }

    update() {

        this.x += this.vx;
        this.y += this.vy;

        this.vx *= 0.98;
        this.vy *= 0.98;

        this.life--;

    }

    draw(ctx) {

        ctx.globalAlpha = this.life / 40;

        ctx.fillStyle = this.color;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 1;

    }

    isDead() {

        return this.life <= 0;

    }

}