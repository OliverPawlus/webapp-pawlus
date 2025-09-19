var audio = new Audio('Audio.mp3');
audio.loop=true;
function distraction(){
    if(audio.paused){
        audio.play();
        document.getElementById("body").style.animationName = "anim";
        document.getElementById("img").style.backgroundImage = "url('img.gif')";
        document.getElementById("le_button").innerHTML = "<h1>CLICK TO STOP</h1>"
        return;
    }
    alert("You are too distracted to stop");

}