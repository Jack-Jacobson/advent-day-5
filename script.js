const magnifying_glass = document.querySelector(".magnifying-glass")
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");
let x = 10;
let y = 10;
const music = new Audio("twenty_one_pilots_-_Days_Lie_Dormant_(mp3.pm).m4a")

function trigger (candy) {
    candy.classList.add("big")
    stage.classList.add("open-" + candy.id);
    if (candy.id === "song"){
        music.play();
    }
}
function revert (candy) {
    candy.classList.remove("big")
    stage.classList.remove("open-" + candy.id);
    if (candy.id === "song") music.pause();
}

document.onkeydown = function (event) {
    if(event.key == "ArrowUp"){
        if (y > 10) y -= 10;
        console.log(x, y);
    }
    else if(event.key == "ArrowDown"){
        if (y < 300) y += 10;
        console.log(x, y);
    }
    else if(event.key == "ArrowLeft"){
        if (x > 10) x -= 10;
        console.log(x, y);
    }
    else if(event.key == "ArrowRight"){
        if (x < 600) x += 10;
        console.log(x, y);
    }
    else{
        return
    }

    magnifying_glass.style.left = `${x-10}px`;
    magnifying_glass.style.top = `${y-10}px`;

    for(candy of candies){
        (x === candy.offsetLeft) && (y === candy.offsetTop) ? trigger(candy) : revert(candy) ;
    }
}
