let level_counter = 0
let counter = 0
let sequence = []
let colors = ["green", "red", "yellow", "blue"]

$(document).keypress(function () {
    if (level_counter === 0) {
        animateRandomColor()
        level_counter += 1
    }
    $("#level-title").text("Level " + level_counter)
})


$(".btn").click(function () {
    user_chosen_color = $(this).attr("id")
    if (user_chosen_color) {
        if (user_chosen_color === sequence[counter]) {
            console.log(sequence)
            playSound(user_chosen_color)
            animateColor(user_chosen_color)
            counter += 1
            if (counter == sequence.length) {
                setTimeout(() => {
                    level_counter += 1;
                    $("#level-title").text("Level " + level_counter)
                    animateRandomColor()
                    counter = 0;
                }, 1000)
            }
        } else {
            playSound("wrong")
            playGameOver()
            $("#level-title").text("Game Over, Press Any Key to Restart")
            level_counter = 0;
            counter = 0;
            sequence = []

        }
    } else {
        console.log("User Chosen Color doesn't exist.")
    }
})

function playSound(color) {
    let audio = new Audio("sounds/" + color + ".mp3");
    audio.play();
}

function animateColor(color) {
    $("#" + color).toggleClass("pressed")
    setTimeout(function () {
        $("#" + color).toggleClass("pressed")
    }, 100)
}

function playGameOver() {
    $("body").toggleClass("game-over")
    setTimeout(() => {
        $("body").toggleClass("game-over")
    }, 100);
}

function animateRandomColor() {
    let random_index = Math.floor(Math.random() * 4)
    sequence.push(colors[random_index])
    animateColor(colors[random_index])
    playSound(colors[random_index])
}