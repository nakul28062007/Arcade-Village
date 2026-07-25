var n1 = Math.floor(Math.random() * 6) + 1;
var n2 = Math.floor(Math.random() * 6) + 1;

var randomDiceImage1 = "dice" + n1 + ".png";
var randomDiceImage2 = "dice" + n2 + ".png";

document.querySelector(".img1").setAttribute("src","./images/"+randomDiceImage1);
document.querySelector(".img2").setAttribute("src","./images/"+randomDiceImage2);

if(n1>n2){
    document.querySelector(".container h1").innerHTML="Player 1 Wins!";
    document.querySelector(".winner_1").setAttribute("src","./images/flag.png");

}
else if(n1==n2){
    document.querySelector(".container h1").innerHTML="Draw!";
    document.querySelector(".winner_2").setAttribute("src","./images/draw.png");
}
else{
    document.querySelector(".container h1").innerHTML="Player 2 Wins!";
    document.querySelector(".winner_2").setAttribute("src","./images/flag.png");
}
