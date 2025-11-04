let max = 1000
let guessNum = Math.floor((Math.random() * max)%100);


function showNumber() {
   let userInput = document.getElementById("numInput").value;
   let userNum = Number(userInput);
   document.getElementById("numInput").value="";
  

   document.getElementById("result").innerText = "your number : " + userNum;
   if (userNum === guessNum) {
      result.textContent = "you win " + guessNum + " is correct";
   } else if (userNum > max/10) {
      result.textContent = "You crossing the max value :" + max/10;
   } else if (userNum > guessNum) {
      result.textContent = "Your number is "+userInput+",Choose small number";
   } else {
      result.textContent = "Your number is "+userInput+",Choose greater number";
   }
}
function resetGame() {
   document.getElementById("numInput").value = "";
   document.getElementById("result").innerText = "";
   guessNum = Math.floor(Math.random() * max%100);
   console.log("Game reset. New number generated.");
}




