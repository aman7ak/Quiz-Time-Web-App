const quesAndAns = [
  {
    ques: "Which keyword is used to declare a variable in JavaScript?",
    option: ["var", "let", "const", "All of the above"],
    ans: "All of the above",
  },
  {
    ques: "What is the output of typeof null?",
    option: ["null", "object", "undefined", "boolean"],
    ans: "object",
  },
  {
    ques: "Which method converts JSON string to object?",
    option: [
      "JSON.parse()",
      "JSON.stringify()",
      "JSON.convert()",
      "JSON.object()",
    ],
    ans: "JSON.parse()",
  },
  {
    ques: "Which company created JavaScript?",
    option: ["Google", "Netscape", "Microsoft", "Oracle"],
    ans: "Netscape",
  },
  {
    ques: "Which symbol is used for single-line comments?",
    option: ["//", "/* */", "<!-- -->", "#"],
    ans: "//",
  },
  {
    ques: "What will 2 + '2' return?",
    option: ["22", "4", "NaN", "Error"],
    ans: "22",
  },
  {
    ques: "Which operator checks both value and type?",
    option: ["==", "=", "===", "!="],
    ans: "===",
  },
  {
    ques: "Which of the following is NOT a JavaScript data type?",
    option: ["String", "Number", "Boolean", "Character"],
    ans: "Character",
  },
  {
    ques: "How do you write a function in JavaScript?",
    option: [
      "function myFunc()",
      "def myFunc()",
      "func myFunc()",
      "method myFunc()",
    ],
    ans: "function myFunc()",
  },
  {
    ques: "Which method adds an element to the end of an array?",
    option: ["push()", "pop()", "shift()", "add()"],
    ans: "push()",
  },
  {
    ques: "What does DOM stand for?",
    option: [
      "Document Object Model",
      "Data Object Memory",
      "Digital Ordinance Model",
      "Document Oriented Module",
    ],
    ans: "Document Object Model",
  },
  {
    ques: "Which method removes the last element of an array?",
    option: ["pop()", "push()", "shift()", "splice()"],
    ans: "pop()",
  },
  {
    ques: "What will Boolean(0) return?",
    option: ["true", "false", "0", "undefined"],
    ans: "false",
  },
  {
    ques: "Which of the following is used to handle asynchronous operations?",
    option: ["Promises", "Loops", "Objects", "Alerts"],
    ans: "Promises",
  },
  {
    ques: "What is the default value of uninitialized variables?",
    option: ["null", "0", "undefined", "NaN"],
    ans: "undefined",
  },
  {
    ques: "Which keyword is used to define a constant in JavaScript?",
    option: ["constant", "let", "const", "var"],
    ans: "const",
  },
  {
    ques: "Which array method loops through each element?",
    option: ["forEach()", "map()", "reduce()", "filter()"],
    ans: "forEach()",
  },
  {
    ques: "Which operator is used for exponentiation?",
    option: ["^", "**", "exp", "power"],
    ans: "**",
  },
  {
    ques: "What will typeof [] return?",
    option: ["array", "object", "list", "undefined"],
    ans: "object",
  },
  {
    ques: "What does NaN stand for?",
    option: [
      "Not a Number",
      "New Assigned Number",
      "No actual Number",
      "Negative and Null",
    ],
    ans: "Not a Number",
  },
  {
    ques: "How do you write an if statement in JavaScript?",
    option: [
      "if(condition)",
      "if condition then",
      "if: condition",
      "if => condition",
    ],
    ans: "if(condition)",
  },
  {
    ques: "Which function prints to the console?",
    option: ["console.log()", "print()", "write()", "display()"],
    ans: "console.log()",
  },
  {
    ques: "Which method converts a number to a string?",
    option: ["toString()", "string()", "convert()", "numToStr()"],
    ans: "toString()",
  },
  {
    ques: "Which loop runs at least once?",
    option: ["for", "while", "do...while", "forEach"],
    ans: "do...while",
  },
  {
    ques: "Which method removes whitespace from both ends of a string?",
    option: ["trim()", "slice()", "replace()", "strip()"],
    ans: "trim()",
  },
];

const quiztimeHomePage = document.querySelector(".quiztime-home-page");
const question = document.querySelector(".question");
const optionsContainer = document.querySelector(".options-container");
const options = document.querySelectorAll(".options");
const timer = document.querySelector(".timer");
const questionNum = document.querySelector(".question-num");
const nextBtn = document.querySelector(".next");
const volume = document.querySelector(".volume");
const correctAudio = document.querySelector(".correct-audio");
const wrongAudio = document.querySelector(".wrong-audio");

// fetching data from localstorage
let myObj = JSON.parse(localStorage.getItem("myObj"));

let counter = myObj.quesNum;
let corectResult = myObj.result;
myObj.totalQues = quesAndAns.length;
let playVolume = false;

// update all elements
function updateAll() {
  // removing styles when next btn is clicked
  optionsContainer.classList.remove("choose");
  quiztimeHomePage.classList.remove("change-bg-yellow");
  quiztimeHomePage.classList.remove("change-bg-red");

  // run if questions are not completed
  if (counter < myObj.totalQues) {
    question.innerText = quesAndAns[counter].ques;

    options.forEach((opt, index) => {
      opt.innerText = quesAndAns[counter].option[index];
      opt.classList.remove("correct");
      opt.classList.remove("wrong");
    });

    questionNum.innerText = `${
      counter + 1 < 10 ? "0" + (counter + 1) : counter + 1
    }/${myObj.totalQues}`;

    counter++;
  }
  // otherwise redirecting on result page
  else {
    location.href = "result.html";
  }
}
updateAll();

// update time
let timerId1;
function updateTime() {
  let startTimer = 30;

  timerId1 = setInterval(() => {
    timer.innerText = `00:${startTimer < 10 ? "0" + startTimer : startTimer}`;

    // update home page bg color
    if (startTimer <= 15 && startTimer > 5) {
      quiztimeHomePage.classList.add("change-bg-yellow");
    } else if (startTimer <= 5) {
      quiztimeHomePage.classList.add("change-bg-red");
    }
    // clear the interval when timer ends
    if (startTimer == 0) {
      optionsContainer.classList.add("choose");
      clearInterval(timerId1);
    }
    startTimer--;
  }, 800);
}
updateTime();

// next btn function
nextBtn.addEventListener("click", () => {
  clearInterval(timerId1);
  updateTime();
  updateAll();

  // updating and storing data in localstorage
  myObj = {
    totalQues: quesAndAns.length,
    quesNum: counter - 1,
    result: corectResult,
    previousResult: myObj.previousResult,
  };

  localStorage.setItem("myObj", JSON.stringify(myObj));
});

// options function
const correctIcon = `<i class="ri-checkbox-circle-fill"></i>`;
const wrongIcon = `<i class="ri-close-circle-fill"></i>`;

options.forEach((opt, index) => {
  const newSpan = document.createElement("span");

  // click event on each options
  opt.addEventListener("click", (e) => {
    // if option matches correct answer
    if (opt.innerText === quesAndAns[counter - 1].ans) {
      corectResult++;
      newSpan.innerHTML = correctIcon;
      opt.classList.add("correct");

      // playing volume
      if (!playVolume) {
        correctAudio.play();
      }
    }
    // if wrong option choose
    else {
      newSpan.innerHTML = wrongIcon;
      opt.classList.add("wrong");

      // playing volume
      if (!playVolume) {
        wrongAudio.play();
      }

      options.forEach((opt) => {
        if (opt.innerText === quesAndAns[counter - 1].ans) {
          const newSpan = document.createElement("span");
          newSpan.innerHTML = correctIcon;
          opt.classList.add("correct");
          opt.append(newSpan);
        }
      });
    }

    opt.append(newSpan);
    opt.parentElement.classList.add("choose");
    clearInterval(timerId1);
  });
});

// volume function
function updateVolume() {
  if (playVolume) {
    volume.innerHTML = `<i class="ri-volume-up-fill"></i>`;
    playVolume = false;
  } else {
    volume.innerHTML = `<i class="ri-volume-off-vibrate-fill"></i>`;
    playVolume = true;
  }
}
volume.addEventListener("click", () => {
  updateVolume();
});
