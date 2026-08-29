var buttonColours=["red", "blue","green","yellow" ];
var gamePattern=[];
var userChosenPattern=[];
var level = 0;


function playSound(name){
    var audio = new Audio("sounds/"+name+".mp3");
    audio.play();
}

function buttonEffect(color){
    $("#"+ color).addClass("pressed");
    setTimeout(function(){
        $("#"+ color).removeClass("pressed")
    },165)

}
function nextSequence(){
    $("#restart-title").html("");
    var randomNum = Math.floor(Math.random()*4);
    var randomChosenColour=buttonColours[randomNum];
    gamePattern.push(randomChosenColour);
    buttonEffect(randomChosenColour);   
    playSound(randomChosenColour);
    level++;
    $("#level-title").html("Level "+level);
}

function startOver(){
    level=0;
    gamePattern=[];
    userChosenPattern=[];
    started=false;
}

$(".btn").click(function(event){
    if(started===false){
        return;
    }
    var userChosenColour = event.target.id;
    userChosenPattern.push(userChosenColour);
    playSound(userChosenColour);
    buttonEffect(userChosenColour);
    var lastIndex = userChosenPattern.length - 1;
    if(gamePattern[lastIndex]!==userChosenPattern[lastIndex]){
        $("body").addClass("game-over");
        playSound("wrong");
        setTimeout(function(){
            $("body").removeClass("game-over");
        },200)
        gamePattern=[];
        userChosenPattern=[];
        level=0;
        $("#level-title").html("Game over!");
        $("#restart-title").html("Press 'a' Key to Restart");
        startOver();
        console.log("wrong");

    }
    else{
        console.log("Correct");
        if(userChosenPattern.length===gamePattern.length){
            userChosenPattern=[];
            setTimeout(function(){
                nextSequence();
            },1000);
        }   
    }
});

var started=false;
$(document).keypress(function(event){
    if(event.key==="a" && started===false){
        started=true;
        nextSequence();
    }
})