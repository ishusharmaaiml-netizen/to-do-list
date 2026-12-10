// Guessing Game

// user enter a max number & then tries to guess
//  a random generated number between 1 to max..
const max= prompt("Enter a max number")

const random = Math.floor((Math.random()*max))+1

let guess = prompt("Please guess the number")
while(true){
    if(guess=="quit"){
        console.log("you quit the guess game")
        break;
    }
    if(guess==random){
        console.log("uou are right!congrates!! random number was",random)
        break;
    }else if(guess<random){
        guess = prompt("HINT:Your guess is small ..Enter larger")
    }else{
        guess = prompt("HINT:your gyess is larger ..Enter lower ")
    }
}