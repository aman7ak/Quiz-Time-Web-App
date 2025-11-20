const finalResult = document.querySelector(".final-result");
const barContainer = document.querySelector(".bar-container");
const leftBar = document.querySelector(".left-bar");
const rightBar = document.querySelector(".right-bar");

const leftBarPercentage = document.querySelector(
  ".left-bar .result-percentage"
);
const rightBarPercentage = document.querySelector(
  ".right-bar .result-percentage"
);


// fetching data from localstorage
let myObj = JSON.parse(localStorage.getItem("myObj"));

const result = myObj.result;
const totalQues = myObj.totalQues;

// restart btn function
const restartBtn = document.querySelector(".restart-btn");
restartBtn.addEventListener("click", () => {
  location.href = "index.html";
});

// updating localstorage data
myObj = {
  totalQues: totalQues,
  quesNum: 0,
  result: result,
  previousResult: myObj.previousResult,
};

// updating previous result based on current result
if (myObj.result > myObj.previousResult) {
  myObj.previousResult = myObj.result;
}
// inserting data in localstorage
localStorage.setItem("myObj", JSON.stringify(myObj));

// updating result text
finalResult.innerText = `${result}/${totalQues}`;

// calculating left and right bar innertext as percentage
const correctChoosePercentage = (result / totalQues) * 100;
const wrongChoosePercentage = 100 - correctChoosePercentage;

leftBarPercentage.innerText = correctChoosePercentage + "%";
rightBarPercentage.innerText = wrongChoosePercentage + "%";

// updating left arrow 
if (leftBarPercentage.innerText === "0%") {
  leftBar.style.display = "none";
} else {
  leftBar.style.display = "block";
}

// updating right arrow 
if (rightBarPercentage.innerText === "0%") {
  rightBar.style.display = "none";
} else {
  rightBar.style.display = "block";
}

// updating left and right bar container width
const barContainerWidth = barContainer.offsetWidth;
leftBar.style.width = `${barContainerWidth * (correctChoosePercentage / 100)}%`;
rightBar.style.width = `${barContainerWidth * (wrongChoosePercentage / 100)}%`;