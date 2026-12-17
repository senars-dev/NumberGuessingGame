let max = parseInt(prompt("Enter the maximum number"));
while(!max || max<1){
  max = parseInt(prompt("Enter a valdi number"));
}
let num = Math.floor(Math.random() * max) + 1;

let guess = parseInt(prompt("Enter your first guess"));

while(guess != num){
  if(guess > num){
  guess = parseInt(prompt("Too big!Make another guess"));
}
  else guess = parseInt(prompt("Too small!Make another guess"));
  }
  if(guess === num) console.log("BINGO");

  

