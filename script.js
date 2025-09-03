gamer_hands = [
    document.getElementById("stone"),
    document.getElementById("scissors"),
    document.getElementById("paper")
]
computer_hands = [
    document.getElementById("comp_stone"),
    document.getElementById("comp_scissors"),
    document.getElementById("comp_paper")
]

let start_button = document.getElementById("start");
let choose_button = document.getElementById("choose");
let computer_window = document.getElementById("computer");
let computer_load = document.getElementById("loading");
let winner_string = document.getElementById("winner"); 


hands_name = ["к", "н", "б"];

let hand = "";
let comp_hand = "";
let game;
let who_is_win = "";

document.querySelectorAll('input[type="radio"][name="hand"]').forEach(radio => {
    radio.addEventListener('change', function(){
        for (let i = 0; i < 3; i++){
            gamer_hands[i].style.display = 'none';
        }
        if (this.checked){
            document.getElementById(this.value).style.display = 'block';
        }
    });
});

function getRandom(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min) + min)
}

function game_start(){
    for (let i = 0; i < 3; i++){
        gamer_hands[i].style.display = 'none';
    }

    clearInterval(hello_hands);
    clearInterval(hello_comp);

    document.querySelectorAll('input[type="radio"][name="hand"]').forEach(radio => {radio.checked = false});
    
    winner_string.textContent = "";
    start_button.style.display = "none";
    choose_button.style.display = "block";
    computer_window.style.display = "none";
    computer_load.style.display = "block"; 

    document.getElementById("change_window").style.display = 'block';
}

function gamer_images(){
    for (let i = 0; i < 3; i++){
        gamer_hands[i].style.display = 'none';
    }

    let index = getRandom(0, 3);

    for (let i = 0; i < 3; i++){
        if (i == index){
            gamer_hands[i].style.display = 'block';
        }
    }
}

function computer_images(){
    for (let i = 0; i < 3; i++){
        computer_hands[i].style.display = 'none';
    }

    let index = getRandom(0, 3);

    for (let i = 0; i < 3; i++){
        if (i == index){
            computer_hands[i].style.display = 'block';
        }
    }
}

function stop_choosing(){
    for (let i = 0; i < 3; i++){
        if(gamer_hands[i].style.display == 'block'){
            hand = hands_name[i];
        }
    }

    clearInterval(game);

    start_button.style.display = "block";
    start_button.textContent = "Начать игру заново";
    choose_button.style.display = "none";
    computer_load.style.display = "none";

    choose_winner();
}

function choose_winner(){ 
    computer_window.style.display = "block";
    
    for (let i = 0; i < 3; i++){
        computer_hands[i].style.display = 'none';
    }

    let index = getRandom(0,3);
    computer_hands[index].style.display = 'block';
    comp_hand = hands_name[index];

    if (hand == comp_hand){
        winner_string.textContent = "У вас НИЧЬЯ!";
    }
    else if((hand == "к" && comp_hand == "н") || (hand == "н" && comp_hand == "б") || (hand == "б" && comp_hand == "к")){
        winner_string.textContent = "Победитель ВЫ!";
    }
    else{
        winner_string.textContent = "Победитель КОМПЬЮТЕР!";
    }
}

let hello_hands = setInterval(gamer_images, 400);
let hello_comp = setInterval(computer_images, 300);

window.onload = hello_hands;
window.onload = hello_comp;