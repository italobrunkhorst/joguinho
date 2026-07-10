import { isKeyPressed } from "./input.js";
import { Bullet } from "./bullet.js";

export class Player {

    constructor(canvas){

        this.canvas = canvas;

        this.width = 50;
        this.height = 50;

        this.x = canvas.width / 2 - this.width / 2;
        this.y = canvas.height - 100;

        this.speed = 6;

        this.bullets = [];

        this.fireRate = 200;
        this.lastShot = 0;
    }

    update(){

        if(isKeyPressed("KeyA") || isKeyPressed("ArrowLeft")){
            this.x -= this.speed;
        }

        if(isKeyPressed("KeyD") || isKeyPressed("ArrowRight")){
            this.x += this.speed;
        }

        if(isKeyPressed("KeyW") || isKeyPressed("ArrowUp")){
            this.y -= this.speed;
        }

        if(isKeyPressed("KeyS") || isKeyPressed("ArrowDown")){
            this.y += this.speed;
        }

        // Limites da tela
        if(this.x < 0) this.x = 0;
        if(this.y < 0) this.y = 0;

        if(this.x + this.width > this.canvas.width)
            this.x = this.canvas.width - this.width;

        if(this.y + this.height > this.canvas.height)
            this.y = this.canvas.height - this.height;

        const agora = Date.now();

        if(isKeyPressed("Space")){

            if(agora - this.lastShot >= this.fireRate){

                this.bullets.push(

                    new Bullet(
                        this.x + this.width/2 - 2,
                        this.y
                    )

                );

                this.lastShot = agora;

            }

        }

        for(let i = this.bullets.length - 1; i >= 0; i--){

            this.bullets[i].update();

            if(this.bullets[i].isOutOfScreen()){

                this.bullets.splice(i,1);

            }

        }
    }

    draw(ctx){

        ctx.fillStyle = "#00FFFF";

        ctx.beginPath();

        ctx.moveTo(this.x + this.width/2, this.y);

        ctx.lineTo(this.x, this.y + this.height);

        ctx.lineTo(this.x + this.width, this.y + this.height);

        ctx.closePath();

        ctx.fill();

        for(const bullet of this.bullets){

            bullet.draw(ctx);

        }

    }

}