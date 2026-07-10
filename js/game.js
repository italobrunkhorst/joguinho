import { desenharBackground } from "./background.js";
import { Player } from "./player.js";
import { Enemy } from "./enemy.js";
import { GameState, setState } from "./gameManager.js";
import { Particle } from "./particles.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let player;
let animation;

let enemies = [];

let score = 0;
let lives = 3;

let enemySpawn = 0;

let particles = [];

export function iniciarJogo() {

    canvas.width = 600;
    canvas.height = 600;

    player = new Player(canvas);

    function loop(){

        desenharBackground();

        enemySpawn++;

        if(enemySpawn >= 90){

            enemies.push(new Enemy(canvas));

            enemySpawn = 0;

        }

        player.update();

        for(let i = enemies.length - 1; i >= 0; i--){

            enemies[i].update();

            if(enemies[i].saiuDaTela()){

                enemies.splice(i,1);

                lives--;

            }

        }
        for(let i = enemies.length - 1; i >= 0; i--){

            const enemy = enemies[i];

            for(let j = player.bullets.length - 1; j >= 0; j--){

                const bullet = player.bullets[j];

                if(

                    bullet.x < enemy.x + enemy.width &&
                    bullet.x + bullet.width > enemy.x &&
                    bullet.y < enemy.y + enemy.height &&
                    bullet.y + bullet.height > enemy.y

                ){

                    for(let p = 0; p < 25; p++){

                        particles.push(

                            new Particle(

                                enemy.x + enemy.width / 2,
                                enemy.y + enemy.height / 2,
                                "#ff6600"

                            )

                        );

                    }

                    enemies.splice(i,1);
                    player.bullets.splice(j,1);

                    score += 10;

                    break;

                }

            }

        }
        for(let i = enemies.length - 1; i >= 0; i--){

            const enemy = enemies[i];

            if(

                player.x < enemy.x + enemy.width &&
                player.x + player.width > enemy.x &&
                player.y < enemy.y + enemy.height &&
                player.y + player.height > enemy.y

            ){
                for(let p = 0; p < 40; p++){

                    particles.push(

                        new Particle(

                            player.x + player.width/2,
                            player.y + player.height/2,
                            "#00ffff"

                        )

                    );

                }
                enemies.splice(i,1);

                lives--;

            }

        }

        for(let i = particles.length - 1; i >= 0; i--){

            particles[i].update();

            if(particles[i].isDead()){

                particles.splice(i,1);

            }

        }

        if(lives <= 0){

            document.getElementById("final-score").textContent =
                "Pontuação: " + score;

            setState(GameState.GAMEOVER);

            cancelAnimationFrame(animation);

            return;

        }
        player.draw(ctx);

        for(const enemy of enemies){
            enemy.draw(ctx);
        }

        for(const particle of particles){

            particle.draw(ctx);

        }

        animation = requestAnimationFrame(loop);

        ctx.fillStyle = "white";
        ctx.font = "24px Arial";

        ctx.fillText("Pontos: " + score,20,35);
        ctx.fillText("Vidas: " + lives,20,70);
    }

    loop();

}

export function pararJogo(){

    cancelAnimationFrame(animation);

}