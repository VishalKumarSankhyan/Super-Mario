let board;
let context;

let width = 1200;
let height = 600;
let background;


// game variable
let gravity = 0.3;
let mario;

let groundImage;
let brickImage;
let marioImage;
let backgroundImage;


// cloud
let cloudSingleImage;
let cloudDoubleImage;
let cloudThirdImage;

// grass
let grassImage;
let grassLargeImage;


// pipe
let pipeTopImage;
let pipeBottomImage;


// magic Brick

let magicBrickImage;


let solidBrickImage;


let brickHeight = 50;
let brickWidth = 50;

let platforms;
let clouds;
let grasses;
let bricksList;
let obstaclesList;
let pipesList;


// villians

let akhruImage;

let akhruList;


let levels = [
    {
        level: 1,

        layout: {
            grounds: (() => {

                const list = [];
                let xPos = 0;   // start from left side
                let index = 0;

                // Ground 1
                list.push({
                    ground: 1,
                    row: 2,
                    columns: 55,
                    x: xPos,
                    y: height - brickHeight * 2,
                    height: brickHeight * 2,
                    width: brickWidth * 55
                });

                xPos += brickWidth * (list[index++].columns) + 150;   // gap after ground 1

                // Ground 2
                list.push({
                    ground: 2,
                    row: 2,
                    columns: 45,
                    x: xPos,
                    y: height - brickHeight * 2,
                    height: brickHeight * 2,
                    width: brickWidth * 45
                });

                xPos += brickWidth * (list[index++].columns) + 100;   // gap after ground 2

                // Ground 3
                list.push({
                    ground: 3,
                    row: 2,
                    columns: 25,
                    x: xPos,
                    y: height - brickHeight * 2,
                    height: brickHeight * 2,
                    width: brickWidth * 25
                });

                xPos += brickWidth * (list[index++].columns) + 150;   // gap after ground 3

                // Ground 4
                list.push({
                    ground: 4,
                    row: 2,
                    columns: 25,
                    x: xPos,
                    y: height - brickHeight * 2,
                    height: brickHeight * 2,
                    width: brickWidth * 25
                });

                xPos += brickWidth * (list[index++].columns) + 150;   // gap after ground 4


                // Ground 5
                list.push({
                    ground: 5,
                    row: 2,
                    columns: 25,
                    x: xPos,
                    y: height - brickHeight * 2,
                    height: brickHeight * 2,
                    width: brickWidth * 25
                });

                return list;

            })(),


            clouds: [
                { x: 50, y: 20, type: 0 },
                { x: 400, y: 80, type: 1 },
                { x: 800, y: 140, type: 2 },
                { x: 1200, y: 190, type: 0 },
                { x: 1600, y: 20, type: 1 },
                { x: 2000, y: 80, type: 2 },
                { x: 2400, y: 140, type: 0 },
                { x: 2800, y: 190, type: 1 },
                { x: 3200, y: 20, type: 2 },
                { x: 3600, y: 80, type: 0 },

                { x: 4000, y: 140, type: 1 },
                { x: 4400, y: 190, type: 2 },
                { x: 4800, y: 20, type: 0 },
                { x: 5200, y: 80, type: 1 },
                { x: 5600, y: 140, type: 2 },
                { x: 6000, y: 190, type: 0 },
                { x: 6400, y: 20, type: 1 },

                { x: 6900, y: 80, type: 1 },
                { x: 7600, y: 140, type: 2 },
                { x: 8400, y: 190, type: 0 },
                { x: 9000, y: 20, type: 1 },
            ],

            grasses: [
                { x: 150, y: height - (brickHeight * 2) - 92, type: 0 },
                { x: 900, y: height - (brickHeight * 2) - 217, type: 1 },

                // Randomly generated
                { x: 1850, y: height - (brickHeight * 2) - 92, type: 0 },
                { x: 3000, y: height - (brickHeight * 2) - 217, type: 1 },
                { x: 4000, y: height - (brickHeight * 2) - 92, type: 0 },
                { x: 4600, y: height - (brickHeight * 2) - 217, type: 1 },
                { x: 5700, y: height - (brickHeight * 2) - 92, type: 0 },
                { x: 7200, y: height - (brickHeight * 2) - 217, type: 1 },
                { x: 8200, y: height - (brickHeight * 2) - 92, type: 0 },
                { x: 8800, y: height - (brickHeight * 2) - 217, type: 1 },
            ]


        }
    }
];


console.log(levels)


function loadImage(src) {
    image = new Image();
    image.src = src;

    return image;
}

function loadImages() {
    groundImage = loadImage("./images/ground brick.jpg");

    brickImage = loadImage("./images/brick.jpg");

    marioImage = loadImage("./images/mario.png");

    backgroundImage = loadImage("./images/background.jpg");


    // grass
    grassImage = loadImage("./images/grass.png");

    grassLargeImage = loadImage("./images/large grass.png");


    // cloud

    cloudSingleImage = loadImage("./images/cloud.png");

    cloudDoubleImage = loadImage("./images/double cloud.png");

    cloudThirdImage = loadImage("./images/triple cloud.png");

    // pipe 

    // pipeImage = loadImage("./images/pipe.png");

    pipeTopImage = loadImage("./images/pipe top.jpg");
    pipeBottomImage = loadImage("./images/pipe bottom.png");


    // console.log(cloudSingleImage)


    solidBrickImage = loadImage("./images/solid brick.jpg");

    // magic brick

    magicBrickImage = loadImage("./images/magicBrick.jpg");


    // villian

    akhruImage = loadImage("./images/villian1.png");
}

class Player {
    constructor() {
        this.position = {
            x: 100,
            y: 200
        },
            this.velocity = {
                x: 0,
                y: 1
            },
            //       this.width = 50;
            // this.height = 75;
            this.width = 40;
        this.height = 60;

    }

    draw() {
        // context.fillStyle = "red";
        // context.fillRect(this.position.x, this.position.y, this.width, this.height);


        context.drawImage(marioImage, this.position.x, this.position.y, this.width, this.height);
    }

    update() {
        this.draw();

        this.position.y += this.velocity.y;
        this.position.x += this.velocity.x;

        if (this.position.y + this.height + this.velocity.y < board.height) {
            this.velocity.y += gravity;
        } else {
            this.velocity.y = 0;
        }

    }
}


class Platform {
    constructor(rows, columns, x, y) {
        this.rows = rows;
        this.columns = columns;
        this.brickHeight = brickHeight;
        this.brickWidth = brickWidth;
        this.height = this.brickHeight * this.rows;
        this.width = this.brickWidth * this.columns;
        this.position = {
            x: x,
            y: y
        }
    }

    draw() {
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.columns; c++) {
                let positionx = this.position.x + (c * this.brickWidth);
                let positiony = this.position.y + (r * this.brickHeight);

                context.drawImage(groundImage, positionx, positiony, this.brickWidth, this.brickHeight);
            }
        }
    }
}


class GenericObject {
    constructor(object, x, y) {
        this.x = x;
        this.y = y;
        this.object = object;
    }

    draw() {
        context.drawImage(this.object.image, this.x, this.y, this.object.width, this.object.height);
    }

}


class Brick {
    constructor(image, x, y, width, height) {
        this.position = {
            x: x,
            y: y
        }
        this.width = width;
        this.height = height;
        this.image = image;
        this.isVisible = true;
    }


    draw() {
        if (this.isVisible) {
            context.drawImage(this.image, this.position.x, this.position.y, this.width, this.height);
        }
    }
}

// generate sprite image of ground. 50 x 50 pixels by size. make the cracks big. cracks should big and big


class BricksPlatform {

    constructor(x, y, briksArr) {
        this.position = {
            x: x,
            y: y
        }

        this.brickList = new Array();

        let xpos = x;

        briksArr.forEach(brick => {
            if (brick === 'x') {
                this.brickList.push(new Brick(brickImage, xpos, y, brickWidth, brickHeight));
            } else {
                this.brickList.push(new Brick(magicBrickImage, xpos, y, brickWidth, brickHeight));
            }
            xpos += brickWidth;
        })


    }

    draw() {
        this.brickList.forEach(brick => {
            // console.log(brick)
            brick.draw();
        })
    }
}


class TrianglePyramid {
    constructor(x, y, rows, columns, type) {
        this.position = {
            x: x,
            y: (y - brickHeight)
        }
        this.rows = rows;
        this.columns = columns;
        this.type = type;

        this.brickList = this.generateBricks();

    }

    generateBricks() {
        let brickList = new Array();

        if (this.type === 'left') {

            for (let c = 0; c < this.columns; c++) {
                for (let r = 0; r <= c; r++) {
                    let xpos = this.position.x + (brickWidth * c);
                    let ypos = this.position.y - (brickHeight * r);

                    brickList.push(new Brick(solidBrickImage, xpos, ypos, brickWidth, brickHeight));
                }
            }

        } else if (this.type === 'right') {

            for (let c = this.columns; c >= 0; c--) {
                for (let r = 0; r < c; r++) {
                    let xpos = this.position.x + (brickWidth * (this.columns - c));
                    let ypos = this.position.y - (brickHeight * r);

                    brickList.push(new Brick(solidBrickImage, xpos, ypos, brickWidth, brickHeight));
                }
            }

        } else if (this.type === 'single') {
            for (let r = 0; r < this.rows; r++) {
                let ypos = this.position.y - (brickHeight * r);
                brickList.push(new Brick(solidBrickImage, this.position.x, ypos, brickWidth, brickHeight));
            }
        }

        return brickList;
    }

    draw() {
        this.brickList.forEach(brick => {
            // console.log(brick)
            brick.draw();
        })
    }
}


class Pipe {
    constructor(x, y, width, height) {
        this.position = {
            x: x,
            y: (y - height)
        }

        this.width = width;
        this.height = height;

        this.pipeTopHeight = 20;
        this.pipeTopWidth = width;


        this.pipeTopPosition = {
            x: this.position.x,
            y: this.position.y
        }


        this.pipeBottomHeight = height - this.pipeTopHeight;
        this.pipeBottomWidth = width - 5;

        this.pipeBottomPosition = {
            x: (this.position.x + ((this.width / 2) - (this.pipeBottomWidth / 2))),
            y: (this.position.y + this.pipeTopHeight)
        }
    }

    draw() {
        // draw pipe top
        context.drawImage(pipeTopImage, this.pipeTopPosition.x, this.pipeTopPosition.y, this.pipeTopWidth, this.pipeTopHeight);

        // draw pipe bottom
        context.drawImage(pipeBottomImage, this.pipeBottomPosition.x, this.pipeBottomPosition.y, this.pipeBottomWidth, this.pipeBottomHeight);

    }

    updateX(x) {
        this.position.x += x;

        this.pipeBottomPosition.x += x;

        this.pipeTopPosition.x += x;

    }
}

class Akhru {
    constructor(x, y) {
        this.height = 65;
        this.width = 50;

        this.position = {
            x: x,
            y: (y - this.height)
        }

        this.velocity = {
            x : 0,
            y : 0
        }

        // this.direction = 'standing'

        this.direction = "left";
    }


    update(){
        if(this.direction === 'standing'){
            this.velocity.x = 0;
        }

        else if(this.direction === 'left'){
            this.velocity.x = -3;
        }
        else  if(this.direction === 'right'){
            this.velocity.x = -3;
        }


        this.position.x += this.velocity.x;
        
        this.position.y += this.velocity.y;



        this.draw();
    }

    draw() {
        context.drawImage(akhruImage, this.position.x, this.position.y, this.width, this.height);
    }
}





window.onload = () => {
    board = document.getElementById("board");

    board.width = width;
    board.height = height;

    context = board.getContext("2d");


    loadImages();



    // cloud object creation

    const cloudObjects = [{
        image: cloudSingleImage,
        width: 200,
        height: 128
    }, {
        image: cloudDoubleImage,
        width: 250,
        height: 129
    }, {
        image: cloudThirdImage,
        width: 250,
        height: 167
    }]


    const grassesObjects = [{
        image: grassImage,
        width: 300,
        height: 92
    },
    {
        image: grassLargeImage,
        width: 400,
        height: 217
    }]


    mario = new Player();

    platforms = new Array();

    clouds = new Array();

    grasses = new Array();


    bricksList = new Array();

    obstaclesList = new Array();


    pipesList = new Array();


    akhruList = new Array();


    akhruList.push(new Akhru(400, (height - (brickHeight * 2))))



    obstaclesList.push(new TrianglePyramid(100, (height - (brickHeight * 2)), 3, 3, 'left'))


    obstaclesList.push(new TrianglePyramid(1000, (height - (brickHeight * 2)), 3, 3, 'right'))

    obstaclesList.push(new TrianglePyramid(300, (height - (brickHeight * 2)), 5, 1, 'single'))



    // obstaclesList.push(new TrianglePyramid(2000, (height - (brickHeight * 3)), 3, 3, 'left'))
    // obstaclesList.push(new TrianglePyramid(2150, (height - (brickHeight * 3)), 4, 1, 'single'))

    // obstaclesList.push(new TrianglePyramid(2200, (height - (brickHeight * 3)), 3, 3, 'right'))




    pipesList.push(new Pipe(1200, (height - (brickHeight * 2)), 80, 100))


    pipesList.push(new Pipe(1800, (height - (brickHeight * 2)), 80, 120))

    pipesList.push(new Pipe(2500, (height - (brickHeight * 2)), 80, 160))

    pipesList.push(new Pipe(1200, (height - (brickHeight * 2)), 80, 100))

    // pipesList.push(new Pipe(600, (height - (brickHeight * 3)), 50, 90))

    // ground



    console.log(obstaclesList)


    bricksList.push(new BricksPlatform(450, 340, ['s']))


    bricksList.push(new BricksPlatform(650, 340, ['x', 's', 'x', 's', 'x']))


    bricksList.push(new BricksPlatform(750, 200, ['s']))


    // platforms.push(new Platform(2, 50, 0, (height - (brickHeight * 2))));

    // platforms.push(new Platform(1, 2, 300, 340));

    // load ground
    levels[0].layout.grounds.forEach(ground => {
        platforms.push(new Platform(ground.row, ground.columns, ground.x, ground.y));
    })


    // load cloud
    levels[0].layout.clouds.forEach(cloud => {
        clouds.push(new GenericObject(cloudObjects[cloud.type], cloud.x, cloud.y));
    })


    // load grasses

    levels[0].layout.grasses.forEach(grass => {
        grasses.push(new GenericObject(grassesObjects[grass.type], grass.x, grass.y));

    })



    animate();

    addEventListener('keydown', keyDown);
    addEventListener('keyup', keyUp);
}


function animate() {
    // clear screen 

    context.clearRect(0, 0, width, height);

    // draw background
    context.drawImage(backgroundImage, 0, 0, width, height);


    // draw ground


    clouds.forEach(cloud => {
        cloud.draw();
    });


    grasses.forEach(grass => {
        grass.draw();
    });



    // console.log(platforms)

    platforms.forEach(platform => {
        platform.draw();
    })



    bricksList.forEach(brickInnerList => {

        brickInnerList.draw();
    })


    obstaclesList.forEach(obstaclesInnerList => {

        // console.log(obstaclesInnerList)

        obstaclesInnerList.draw();
    })



    bricksList.forEach(brick => {
        brick.draw();
    })


    pipesList.forEach(pipe => {
        pipe.draw();
    })


    akhruList.forEach(akhru =>{
        akhru.update();
    })


    // draw Mario
    mario.update();



    // draw frame
    // 20 frame 


    if (keys.right.pressed && mario.position.x < 400) {
        mario.velocity.x = 3;
    }
    else if (keys.left.pressed && mario.position.x > 100) {
        mario.velocity.x = -3;
    }
    else {
        mario.velocity.x = 0;

        if (keys.right.pressed) {

            platforms.forEach(platform => {
                platform.position.x -= 5;
            })

            grasses.forEach(grass => {
                grass.x -= 5;
            });

            clouds.forEach(cloud => {
                cloud.x -= 5;
            });



            bricksList.forEach(brickInnerList => {
                brickInnerList.x -= 5;
                brickInnerList.brickList.forEach(brick => {
                    brick.position.x -= 5;
                })
            })


            obstaclesList.forEach(obstaclesInnerList => {
                obstaclesInnerList.x -= 5;
                obstaclesInnerList.brickList.forEach(brick => {
                    brick.position.x -= 5;
                })
            })


            pipesList.forEach(pipe => {
                pipe.updateX(-5)
            })


        } else if (keys.left.pressed) {
            platforms.forEach(platform => {
                platform.position.x += 5;
            })

            clouds.forEach(cloud => {
                cloud.x += 5;
            });

            grasses.forEach(grass => {
                grass.x += 5;
            });

            bricksList.forEach(brickInnerList => {
                brickInnerList.position.x += 5;
                brickInnerList.brickList.forEach(brick => {
                    brick.position.x += 5;
                })
            })

            obstaclesList.forEach(obstaclesInnerList => {
                obstaclesInnerList.position.x += 5;
                obstaclesInnerList.brickList.forEach(brick => {
                    brick.position.x += 5;
                })
            })

            pipesList.forEach(pipe => {
                pipe.updateX(5)
            })

        }
    }



    // collision check

    platforms.forEach(platform => {
        let marioTop = mario.position.y;
        let marioBottom = marioTop + mario.height;
        let marioLeft = mario.position.x;
        let marioRight = marioLeft + mario.width;

        // Mario's position next frame for vertical movement
        let marioNextTop = marioTop + mario.velocity.y;


        let marioNextRight = marioRight + mario.velocity.x; // Mario's position next frame for right movement
        let marioNextLeft = marioLeft + mario.velocity.x; // Mario's position next frame for left movement


        let platformTop = platform.position.y;
        let platformBottom = platformTop + platform.height;
        let platformLeft = platform.position.x;
        let platformRight = platformLeft + platform.width;


        if (marioBottom <= platformTop
            && marioBottom + mario.velocity.y >= platformTop
            && (marioRight - 5) >= platformLeft
            && marioLeft <= (platformRight - 5)
        ) {
            mario.velocity.y = 0;
        }

        // down

        else if (marioNextTop <= platformBottom // Mario's next top edge is past the platform's bottom edge
            && marioTop > platformBottom // Mario is currently below the platform
            && mario.velocity.y < 0 // Ensures Mario is moving upwards
            && (marioRight - 5) >= platformLeft
            && marioLeft <= (platformRight - 5)
        ) {
            // Prevent upward movement
            mario.velocity.y = 0;
            // Force Mario's top edge to stop exactly at the platform's bottom
            mario.position.y = platformBottom;
        }


        // --- 2. SIDE COLLISION (Right movement hits Platform's Left side) ---
        else if (marioNextRight >= platformLeft // Mario's next right edge is past the platform's left edge
            && marioLeft < platformLeft // Mario is currently to the left of the platform
            && marioBottom > platformTop // Y-axis overlap (bottom edge check)
            && marioTop < platformBottom // Y-axis overlap (top edge check)
        ) {
            // Prevent horizontal movement and set Mario's position to stop exactly at the platform's edge
            mario.velocity.x = 0;
            mario.position.x = platformLeft - mario.width;
        }
        // 

        // --- 3. SIDE COLLISION (Left movement hits Platform's Right side) ---
        else if (marioNextLeft <= platformRight // Mario's next left edge is past the platform's right edge
            && marioRight > platformRight // Mario is currently to the right of the platform
            && marioBottom > platformTop // Y-axis overlap (bottom edge check)
            && marioTop < platformBottom // Y-axis overlap (top edge check)
        ) {
            // Prevent horizontal movement and set Mario's position to stop exactly at the platform's edge
            mario.velocity.x = 0;
            mario.position.x = platformRight; // Mario's left edge is set to the platform's right edge
        }
    })


    bricksList.forEach(brickInnerList => {

        brickInnerList.brickList.forEach(brick => {
            if (!brick.isVisible) {
                return;
            }
            let marioTop = mario.position.y;
            let marioBottom = marioTop + mario.height;
            let marioLeft = mario.position.x;
            let marioRight = marioLeft + mario.width;

            // Mario's position next frame for vertical movement
            let marioNextTop = marioTop + mario.velocity.y;


            let marioNextRight = marioRight + mario.velocity.x; // Mario's position next frame for right movement
            let marioNextLeft = marioLeft + mario.velocity.x; // Mario's position next frame for left movement


            let brickTop = brick.position.y;
            let brickBottom = brickTop + brick.height;
            let brickLeft = brick.position.x;
            let brickRight = brickLeft + brick.width;



            if (marioBottom <= brickTop
                && marioBottom + mario.velocity.y >= brickTop
                && (marioRight - 5) >= brickLeft
                && marioLeft <= (brickRight - 5)
            ) {
                mario.velocity.y = 0;
            }

            // down

            else if (marioNextTop <= brickBottom // Mario's next top edge is past the brick's bottom edge
                && marioTop > brickBottom // Mario is currently below the brick
                && mario.velocity.y < 0 // Ensures Mario is moving upwards
                && (marioRight - 5) >= brickLeft
                && marioLeft <= (brickRight - 5)
            ) {
                // Prevent upward movement
                mario.velocity.y = 0;
                // Force Mario's top edge to stop exactly at the brick's bottom
                mario.position.y = brickBottom;


                // brick.isVisible = false;
            }


            // --- 2. SIDE COLLISION (Right movement hits brick's Left side) ---
            else if (marioNextRight >= brickLeft // Mario's next right edge is past the brick's left edge
                && marioLeft < brickLeft // Mario is currently to the left of the brick
                && marioBottom > brickTop // Y-axis overlap (bottom edge check)
                && marioTop < brickBottom // Y-axis overlap (top edge check)
            ) {
                // Prevent horizontal movement and set Mario's position to stop exactly at the brick's edge
                mario.velocity.x = 0;
                mario.position.x = brickLeft - mario.width;
            }
            // 

            // --- 3. SIDE COLLISION (Left movement hits brick's Right side) ---
            else if (marioNextLeft <= brickRight // Mario's next left edge is past the brick's right edge
                && marioRight > brickRight // Mario is currently to the right of the brick
                && marioBottom > brickTop // Y-axis overlap (bottom edge check)
                && marioTop < brickBottom // Y-axis overlap (top edge check)
            ) {
                // Prevent horizontal movement and set Mario's position to stop exactly at the brick's edge
                mario.velocity.x = 0;
                mario.position.x = brickRight; // Mario's left edge is set to the platform's right edge
            }
        })
    })



    obstaclesList.forEach(obstaclesInnerList => {

        obstaclesInnerList.brickList.forEach(brick => {
            let marioTop = mario.position.y;
            let marioBottom = marioTop + mario.height;
            let marioLeft = mario.position.x;
            let marioRight = marioLeft + mario.width;

            // Mario's position next frame for vertical movement
            let marioNextTop = marioTop + mario.velocity.y;


            let marioNextRight = marioRight + mario.velocity.x; // Mario's position next frame for right movement
            let marioNextLeft = marioLeft + mario.velocity.x; // Mario's position next frame for left movement


            let brickTop = brick.position.y;
            let brickBottom = brickTop + brick.height;
            let brickLeft = brick.position.x;
            let brickRight = brickLeft + brick.width;


            if (marioBottom <= brickTop
                && marioBottom + mario.velocity.y >= brickTop
                && (marioRight - 5) >= brickLeft
                && marioLeft <= (brickRight - 5)
            ) {
                mario.velocity.y = 0;
            }

            // down

            else if (marioNextTop <= brickBottom // Mario's next top edge is past the brick's bottom edge
                && marioTop > brickBottom // Mario is currently below the brick
                && mario.velocity.y < 0 // Ensures Mario is moving upwards
                && (marioRight - 5) >= brickLeft
                && marioLeft <= (brickRight - 5)
            ) {
                // Prevent upward movement
                mario.velocity.y = 0;
                // Force Mario's top edge to stop exactly at the brick's bottom
                mario.position.y = brickBottom;
            }


            // --- 2. SIDE COLLISION (Right movement hits brick's Left side) ---
            else if (marioNextRight >= brickLeft // Mario's next right edge is past the brick's left edge
                && marioLeft < brickLeft // Mario is currently to the left of the brick
                && marioBottom > brickTop // Y-axis overlap (bottom edge check)
                && marioTop < brickBottom // Y-axis overlap (top edge check)
            ) {
                // Prevent horizontal movement and set Mario's position to stop exactly at the brick's edge
                mario.velocity.x = 0;
                mario.position.x = brickLeft - mario.width;
            }
            // 

            // --- 3. SIDE COLLISION (Left movement hits brick's Right side) ---
            else if (marioNextLeft <= brickRight // Mario's next left edge is past the brick's right edge
                && marioRight > brickRight // Mario is currently to the right of the brick
                && marioBottom > brickTop // Y-axis overlap (bottom edge check)
                && marioTop < brickBottom // Y-axis overlap (top edge check)
            ) {
                // Prevent horizontal movement and set Mario's position to stop exactly at the brick's edge
                mario.velocity.x = 0;
                mario.position.x = brickRight; // Mario's left edge is set to the platform's right edge
            }
        })
    })



    pipesList.forEach(pipe => {



        let marioTop = mario.position.y;
        let marioBottom = marioTop + mario.height;
        let marioLeft = mario.position.x;
        let marioRight = marioLeft + mario.width;

        // Mario's position next frame for vertical movement
        let marioNextTop = marioTop + mario.velocity.y;


        let marioNextRight = marioRight + mario.velocity.x; // Mario's position next frame for right movement
        let marioNextLeft = marioLeft + mario.velocity.x; // Mario's position next frame for left movement


        let pipeTop = pipe.position.y;
        let pipeBottom = pipeTop + pipe.height;
        let pipeLeft = pipe.position.x;
        let pipeRight = pipeLeft + pipe.width;


        if (marioBottom <= pipeTop
            && marioBottom + mario.velocity.y >= pipeTop
            && (marioRight - 5) >= pipeLeft
            && marioLeft <= (pipeRight - 5)
        ) {
            mario.velocity.y = 0;
        }

        // down

        else if (marioNextTop <= pipeBottom // Mario's next top edge is past the pipe's bottom edge
            && marioTop > pipeBottom // Mario is currently below the pipe
            && mario.velocity.y < 0 // Ensures Mario is moving upwards
            && (marioRight - 5) >= pipeLeft
            && marioLeft <= (pipeRight - 5)
        ) {
            // Prevent upward movement
            mario.velocity.y = 0;
            // Force Mario's top edge to stop exactly at the brick's bottom
            mario.position.y = pipeBottom;
        }


        // --- 2. SIDE COLLISION (Right movement hits pipe's Left side) ---
        else if (marioNextRight >= pipeLeft // Mario's next right edge is past the pipe's left edge
            && marioLeft < pipeLeft // Mario is currently to the left of the pipe
            && marioBottom > pipeTop // Y-axis overlap (bottom edge check)
            && marioTop < pipeBottom // Y-axis overlap (top edge check)
        ) {
            // Prevent horizontal movement and set Mario's position to stop exactly at the pipe's edge
            mario.velocity.x = 0;
            mario.position.x = pipeLeft - mario.width;
        }
        // 

        // --- 3. SIDE COLLISION (Left movement hits pipe's Right side) ---
        else if (marioNextLeft <= pipeRight // Mario's next left edge is past the pipe's right edge
            && marioRight > pipeRight // Mario is currently to the right of the pipe
            && marioBottom > pipeTop // Y-axis overlap (bottom edge check)
            && marioTop < pipeBottom // Y-axis overlap (top edge check)
        ) {
            // Prevent horizontal movement and set Mario's position to stop exactly at the pipe's edge
            mario.velocity.x = 0;
            mario.position.x = pipeRight; // Mario's left edge is set to the platform's right edge
        }


        //pipe.updateX(-5)
    })

    // setTimeout(animate, 10);

    requestAnimationFrame(animate)
}

const keys = {
    right: {
        pressed: false
    },
    left: {
        pressed: false
    },
    up: {
        pressed: false
    },
    down: {
        pressed: false
    }
}


function keyDown(event) {
    const code = event.code;

    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'KeyW', 'KeyS', 'KeyA', 'KeyD'].includes(code)) {
        event.preventDefault();
    }



    if (code === 'ArrowUp' || code === 'KeyW') {
        // mario.velocity.y -= 10;
        if (mario.velocity.y === 0) {
            mario.velocity.y = -10; // jump impulse (negative = upward)
        }

    } else if (code === 'ArrowDown' || code === 'KeyS') {

    } else if (code === 'ArrowLeft' || code === 'KeyA') {
        keys.left.pressed = true;
    } else if (code === 'ArrowRight' || code === 'KeyD') {
        keys.right.pressed = true;
    }

}


function keyUp(event) {
    const code = event.code;

    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'KeyW', 'KeyS', 'KeyA', 'KeyD'].includes(code)) {
        event.preventDefault();
    }



    if (code === 'ArrowUp' || code === 'KeyW') {
        mario.velocity.y = 0;

    } else if (code === 'ArrowDown' || code === 'KeyS') {


    } else if (code === 'ArrowLeft' || code === 'KeyA') {
        keys.left.pressed = false;

    } else if (code === 'ArrowRight' || code === 'KeyD') {
        keys.right.pressed = false;
    }

}