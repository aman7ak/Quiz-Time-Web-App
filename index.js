const myObj = JSON.parse(localStorage.getItem("myObj")) || {
  totalQues: 0,
  quesNum: 0,
  result: 0,
  previousResult: 0,
};

if (myObj.quesNum === 0) {
  myObj.result = 0;
}

localStorage.setItem("myObj", JSON.stringify(myObj));

const startBtn = document.querySelector(".home-page-btn");
startBtn.addEventListener("click", () => {
  location.href = "quiztime.html";
});

const homePageScore = document.querySelector(".home-page-score");
homePageScore.innerText = `Highest Score: ${myObj.previousResult}/${myObj.totalQues}`;
