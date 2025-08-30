const words = ['JavaScript', 'CallBack', 'Function', 'Variable', 'Object', 'Return', 'Timer', 'Array'];
let currentWord;
let score = 0;
let time = 0;
let timerId;

// Returning function (multiplier)
function multiplier(factor) {
    return function(points) {
        return points * factor
    }
};

const doublePoints = multiplier(2);

// Callback function for checking word
function checkWord(userInput, correctWord, callback) {
    const isCorrect = userInput === correctWord;
    callback(isCorrect)
};

// Show a new random word
function showWord() {
    currentWord = words[Math.floor(Math.random() * words.length)];
    document.getElementById('word').textContent = currentWord;
};

// Start the game

function startGame() {
    score = 0;
    time = 30;
    document.getElementById('score').textContent = `Score: ${score}`;
    document.getElementById('timer').textContent = `Time: ${time}`;
    showWord();

    clearInterval(timerId);
    timerId = setInterval(updateTime, 1000);
    
};
// Update time
function updateTime() {
    time --;
    document.getElementById('timer').textContent = `Time: ${time}`;

    if(time <= 0) {
        clearInterval(timerId);
        alert(`Game over! Your final score: ${score}`);
    }
};

// Handle user typing
document.getElementById('input').addEventListener('input', function() {
    const userInput = this.value;
    checkWord(userInput,currentWord, function(isCorrect) {
        if(isCorrect) {
            score += doublePoints(5);
            document.getElementById('score').textContent = `Score: ${score}`;
            this.value = '';
            showWord();
        }

    }.bind(this));
});

// Start button
document.getElementById('startBtn').addEventListener('click', startGame);