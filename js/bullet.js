export class Bullet {

    constructor(x, y){

        this.x = x;
        this.y = y;

        this.width = 4;
        this.height = 20;

        this.speed = 10;

    }

    update(){

        this.y -= this.speed;

    }

    draw(ctx){

        ctx.fillStyle = "#00ffff";

        ctx.fillRect(
            this.x,
            this.y,
            this.width,
            this.height
        );

    }

    isOutOfScreen(){

        return this.y + this.height < 0;

    }

}