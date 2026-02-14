const question=document.getElementById("question");
const choices=Array.from(document.getElementsByClassName("choice-text"));
const progressText =document.getElementById("progressText");
const scoreText=document.getElementById("score");
const progressBarfull=document.getElementById("progressBarfull");
const loader =document.getElementById("loader");
const game=document.getElementById("game");


let currentQuestions ={};
let acceptingAnswers=false;
let score=0;
let questionCounter=0;
let availableQuestions=[];

let questions = [];

fetch ("https://opentdb.com/api.php?amount=10&category=9&difficulty=easy&type=multiple")
  .then(res => {
  return res.json();
  })
  .then(loadQuestions => {
    console.log(loadQuestions.results);

    questions = loadQuestions.results.map(questionData => {
        const formattedQuestions = {
            question: questionData.question
        };

        const answerChoices = [...questionData.incorrect_answers];

        formattedQuestions.answer = Math.floor(Math.random() * 3) + 1;
        answerChoices.splice(
            formattedQuestions.answer - 1,
            0,
            questionData.correct_answer
        );

        answerChoices.forEach((choice, index) => {
            formattedQuestions["choice" + (index + 1)] = choice;
        });

        return formattedQuestions;
    });
    startGame();
})
.catch(err => {
    console.error(err);
});


//constants

const CORRECT_BONUS = 10;
const MAX_QUESTIONS = 5;

startGame = () => {
    questionCounter = 0;
    score=0;
    availableQuestions=[...questions];
    getNewQuestions();
    game.classList.remove("hidden");
    loader.classList.add("hidden");
};

getNewQuestions=() =>{

    if(availableQuestions.length=== 0 || questionCounter >= MAX_QUESTIONS){
        localStorage.setItem("mostRecentScore",score);
        //go to the end page
        return window.location.assign("end.html");
    }
    questionCounter++;
    progressText.innerText= `Question ${questionCounter}/${MAX_QUESTIONS}`;
    
    //Update the progressbar

    console.log((questionCounter/ MAX_QUESTIONS)*100);
    progressBarfull.style.width= `${(questionCounter/ MAX_QUESTIONS) * 100}%`;

    const questionIndex=Math.floor(Math.random() * availableQuestions.length);
    currentQuestions=availableQuestions[questionIndex];
    question.innerText=currentQuestions.question;

    choices.forEach( choice =>{
        const number =choice.dataset['number'];
        choice.innerText =currentQuestions['choice' + number];
    });
    availableQuestions.splice(questionIndex,1);
    acceptingAnswers=true;
};

choices.forEach(choice => {
    choice.addEventListener('click',e =>{
        if(!acceptingAnswers) return;

        acceptingAnswers =false;
        const selectedChoice =e.target;
        const selectedAnswer = selectedChoice.dataset["number"];

        const classToApply=
        selectedAnswer==currentQuestions.answer ? "correct" : "incorrect";
        
        if(classToApply === 'correct'){
            incrementScore(CORRECT_BONUS);
        }
        
        selectedChoice.parentElement.classList.add(classToApply);
        setTimeout( ()=>{
            selectedChoice.parentElement.classList.remove(classToApply);
            getNewQuestions();
        }, 1000);
        
    });
});

incrementScore = num => {
    score+=num;
    scoreText.innerText = score;
};




