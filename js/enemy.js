export class Enemy {

    constructor(canvas){

        this.canvas = canvas;

        this.width = 40;
        this.height = 40;

        this.x = Math.random() * (canvas.width - this.width);
        this.y = -this.height;

        this.speed = 1.5 + Math.random() * 2;
    }

    update(){
        this.y += this.speed;
    }

    draw(ctx){

        ctx.fillStyle = "#ff3b3b";

        ctx.beginPath();

        ctx.moveTo(this.x + this.width/2, this.y + this.height);

        ctx.lineTo(this.x, this.y);

        ctx.lineTo(this.x + this.width, this.y);

        ctx.closePath();

        ctx.fill();

    }

    saiuDaTela(){
        return this.y > this.canvas.height;
    }

}