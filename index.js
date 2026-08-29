var x = 300;
var y = 300;
var keys = {};
var currentGameLink ="";
$(document).keydown(function (event) {
    if(event.key==="Enter" && currentGameLink!==""){
        window.location.href = currentGameLink;
    }
});

function run() {
  if($(".player").attr("src") !== "./assets/images/run.gif") {
    $(".player").attr("src", "./assets/images/run.gif");
  }
}

function ideal() {
  if ($(".player").attr("src") !== "./assets/images/ideal.png") {
    $(".player").attr("src", "./assets/images/ideal.png");
  }
}

$(document).keydown(function (event) {
  var key = event.code;
  keys[key] = true;
});

$(document).keyup(function (event) {
  var key = event.code;
  keys[key] = false;
});

setInterval(function () {
  if (keys["KeyW"]) {
    y--;
  }
  if (keys["KeyS"]) {
    y++;
  }
  if (keys["KeyA"]) {
    x--;
  }
  if (keys["KeyD"]) {
    x++;
  }
  var isMoving = keys["KeyW"] || keys["KeyS"] || keys["KeyA"] || keys["KeyD"];
  if (isMoving) {
    run();
  } else {
    ideal();
  }
  x= Math.max(0,Math.min(x,905));
  y= Math.max(20,Math.min(y,485));
  $(".player").css("top", y + "px");
  $(".player").css("left", x + "px");
  if(x>=87 && x<=191 && y>=246 && y<=315){
    $(".game-message").text("press Enter to start DiceGame").css({
            left: "80px",
            top: "260px",
            "z-index": "10"
        }).show();
        currentGameLink = "./games/dice-game/dicee.html";
    console.log("You are in the house 1");
  }
  else if(x>=430 && x<=524 && y>=103 && y<=165){
    $(".game-message").text("press Enter to start Simon Game").css({
            left: "400px",
            top: "103px",
            "z-index": "10"
        }).show();
    currentGameLink = "./games/simon-game/index.html";


    console.log("You are in the house 2");
  }
  else if(x>=752 && x<=828 && y>=293 && y<=363){
    $(".game-message").text("press Enter to start Drum-kit Game").css({
            left: "660px",
            top: "300px",
            "z-index": "10"
        }).show();
     currentGameLink = "./games/drum-kit/index.html";

    console.log("You are in the house 3");
  }
  else{
    $(".game-message").hide();
  }
  console.log(x,y);
}, 16);

 
