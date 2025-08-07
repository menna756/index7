      function checkAnswer() {
        const userInput = document.getElementById("answerInput").value.trim().toLowerCase();
        const correctAnswer = "belle";
        const result = document.getElementById("result");
      

       
        if (userInput === correctAnswer) {
          result.textContent = " Correct! It's Belle!";
        } else {
          result.textContent = " Wrong. Try again!";
        }
      }
    
      
    
