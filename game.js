let gamenumber=25;
let usernumber=prompt('guess the game number');
console.log(usernumber);
while(usernumber!=gamenumber){
usernumber=prompt("you entered wrong number,guess again");
}
console.log("congratulations,you entered a right number");