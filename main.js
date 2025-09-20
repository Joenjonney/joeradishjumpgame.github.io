var canvas = document.getElementById('canvas');
var ctx = canvas.getContext('2d');

canvas.width = window.innerWidth - 100;
canvas.height = window.innerHeight - 100;

var img2 = new Image();
img2.src = 'img/dinosaur.png'; 
var dinoImageWidth = 100; 
var dinoImageHeight = 100; 

var dino = {
  x : 10,
  y : 200,
  width : dinoImageWidth * 0.3, 
  height : dinoImageHeight * 0.4, 
  draw() {
    
    ctx.drawImage(img2, this.x, this.y, dinoImageWidth, dinoImageHeight); 
  }
}

var img1 = new Image();
img1.src = 'img/cactus.png';
var cactusImageWidth = 100; 
var cactusImageHeight = 100; 

class Cactus {
  constructor() {
    this.x = canvas.width;
    this.y = 200;
    this.width = cactusImageWidth * 0.3; 
    this.height = cactusImageHeight * 0.5; 
  }
  draw() {
    ctx.drawImage(img1, this.x, this.y, cactusImageWidth, cactusImageHeight); 
  }
}

  var timer = 0;
  var cactus여러개 = [];
  var 점프timer = 0;
  var animation;

function 프레임마다실행할거 () {
  animation = requestAnimationFrame(프레임마다실행할거);
  timer++;
  ctx.clearRect(0,0, canvas.width, canvas.height);

  if (timer % 180 === 0) { 
    var cactus = new Cactus();
    cactus여러개.push(cactus);
  }

  cactus여러개.forEach((a, i, o) => {

    if(a.x < -cactusImageWidth) { 
      o.splice(i, 1)
    }
    
    a.x-= 2; 

    충돌하냐(dino, a);

    a.draw();
  })

  if (점프중 == true) {
    dino.y -= 3; 
    점프timer++;
  }
  if (점프중 == false) {
    if(dino.y < 200){ 
      dino.y += 2;
    }
  }
  if (점프timer > 35) { 
    점프중 = false;
    점프timer = 0;
  }
  dino.draw();
}

프레임마다실행할거();

// 충돌 확인
function 충돌하냐 ( dino, cactus ) {
  
  if (dino.x < cactus.x + cactus.width &&
      dino.x + dino.width > cactus.x &&
      dino.y < cactus.y + cactus.height &&
      dino.y + dino.height > cactus.y) {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    cancelAnimationFrame(animation);
    alert("게임 오버!"); 
  }
}

var 점프중 = false;
document.addEventListener('keydown', function(e) {
  if(e.code === 'Space' && dino.y >= 200) { 
    점프중 = true;
  }
})