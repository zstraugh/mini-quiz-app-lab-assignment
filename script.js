document.write("mini quiz<br>"); 

function checkAnswers() {
  let questions = [
    { question: "Who lives in a pineapple under the sea?", answer: "SpongeBob" },
    { question: "What color is the sky?", answer: "Blue" },
    { question: "Are tomatos a fruit?", answer: "yes" },
    { question: "Do pineapples belong on pizza?", answer: "no..you weirdo" },
  ];

  let userAnswer = [
    document.getElementById("q1").value,
    document.getElementById("q2").value,
    document.getElementById("q3").value,
    document.getElementById("q4").value
  ];

  let output = "<ol>";

  for (let i = 0; i < userAnswer.length; i++) {
    let result = "";
    if (questions[i].answer.toLowerCase() === userAnswer[i].toLowerCase()) {
      result = "correct";
    } else {
      result = "incorrect";
    }
    output += `<li>${questions[i].question}<br>
               Your answer: ${userAnswer[i]}<br>
               Result: ${result}</li><br>`;
  }

  output += "</ol>";
  document.getElementById("quizOutput").innerHTML = output;

}