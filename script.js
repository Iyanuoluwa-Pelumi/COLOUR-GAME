// Load score from localStorage or initialize
let score = JSON.parse(localStorage.getItem('score')) || { win: 0, losses: 0, tie: 0 };

// Initial display
updateScoreDisplay();

function pickComputerMove() {
    const randomNumber = Math.random();
    if (randomNumber < 1 / 3) {
        return 'red';
    } else if (randomNumber < 2 / 3) {
        return 'green';
    } else {
        return 'blue';
    }
}

function playGame(playerChoice) {
    const computerChoice = pickComputerMove();
    let result = '';

    if (playerChoice === computerChoice) {
        result = 'It\'s a Tie!';
        score.tie += 1;
    } else if (
        (playerChoice === 'red' && computerChoice === 'blue') ||
        (playerChoice === 'green' && computerChoice === 'red') ||
        (playerChoice === 'blue' && computerChoice === 'green')
    ) {
        result = 'You Win!';
        score.win += 1;
    } else {
        result = 'You Lose!';
        score.losses += 1;
    }

    // Save updated score to localStorage
    localStorage.setItem('score', JSON.stringify(score));

    // Update Displays
    document.querySelector('.choices').innerHTML = `You picked: ${playerChoice} <br/> Computer picked: ${computerChoice}`;
    document.querySelector('.result').innerHTML = ` <p class="result-display">${result}<p/>`;
    updateScoreDisplay();
}


function resetGame() {
    score = { win: 0, losses: 0, tie: 0 };
    localStorage.setItem('score', JSON.stringify(score));

    document.querySelector('.choices').textContent = '';
    document.querySelector('.result').textContent = 'Score has been reset.';
    updateScoreDisplay();
}

function updateScoreDisplay() {
    document.querySelector('.scores').textContent = `Wins: ${score.win}, Losses: ${score.losses}, Ties: ${score.tie}`;
}


    //AUTO PLAY
let autoPlay = document.querySelector('.auto-play');
    autoPlay.addEventListener('click', function () {
    setInterval(function () {
        const playerChoice = pickComputerMove()
        playGame(playerChoice);
}, 2000)

document.querySelector('.auto-work').textContent = `${'Auto Playing. Refresh page to exit auto.'}`
});

//Theme Functionality
let headingDiv = document.querySelector('.heading');
let colorMode = document.querySelector('svg');
let footerColor = document.querySelector('footer');

// Function to apply Dark Mode
function applyDarkMode() {
    document.body.style.backgroundColor = 'black';
    document.body.style.color = 'white';
    colorMode.style.fill = 'white';
    footerColor.style.backgroundColor = 'black';
    footerColor.style.color = 'white';
    headingDiv.style.borderBottom = '1px solid white';
    footerColor.style.boxShadow = '0 -2px 4px  #ffff'
    // Transitions
    //document.body.style.transition = '2s';
    //colorMode.style.transition = '2s';
    //footerColor.style.transition = '2s';
}

// Function to apply Light Mode
function applyLightMode() {
    document.body.style.backgroundColor = 'white';
    document.body.style.color = 'black';
    colorMode.style.fill = 'black';
    footerColor.style.backgroundColor = 'white';
    footerColor.style.color = 'black';
    headingDiv.style.borderBottom = '1px solid black';
    footerColor.style.boxShadow = '0 -2px 4px  rgba(0, 0, 0.1)'
    // Transitions
    document.body.style.transition = '2s';
    colorMode.style.transition = '2s';
    footerColor.style.transition = '2s';
}

// Load theme on page load
window.addEventListener('DOMContentLoaded', () => {
    let savedTheme = localStorage.getItem('colorMode');
    if (savedTheme === 'dark') {
        applyDarkMode();
    } else {
        applyLightMode();
    }
});

// Toggle theme on click
colorMode.addEventListener('click', () => {
    let currentTheme = localStorage.getItem('colorMode');
    if (currentTheme === 'dark') {
        applyLightMode();
        localStorage.setItem('colorMode', 'light');
    } else {
        applyDarkMode();
        localStorage.setItem('colorMode', 'dark');
    }
});