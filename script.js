const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const question = document.getElementById('question');
const container = document.getElementById('container');

let firstNoClick = true;

const moveButton = () => {
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const maxX = window.innerWidth - btnRect.width;
    const maxY = window.innerHeight - btnRect.height;

    let newX = Math.random() * maxX;
    let newY = Math.random() * maxY;
    
    // A simple check to avoid placing the button directly over the main container
    const containerX_start = containerRect.left;
    const containerX_end = containerRect.right;
    const containerY_start = containerRect.top;
    const containerY_end = containerRect.bottom;

    if (newX > containerX_start && newX < containerX_end && newY > containerY_start && newY < containerY_end) {
        newX = newX > (window.innerWidth / 2) ? newX + containerRect.width/2 : newX - containerRect.width/2;
        newY = newY > (window.innerHeight / 2) ? newY + containerRect.height/2 : newY - containerRect.height/2;
    }
    
    // Ensure it doesn't go off-screen after adjustment
    if (newX < 0) newX = 0;
    if (newY < 0) newY = 0;
    if (newX > maxX) newX = maxX;
    if (newY > maxY) newY = maxY;

    noBtn.style.position = 'absolute';
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
};

noBtn.addEventListener('click', () => {
    if (firstNoClick) {
        firstNoClick = false;
        question.textContent = 'You will be hacked if you select no!';
        yesBtn.style.display = 'none';
        noBtn.textContent = '...';

        setTimeout(() => {
            question.textContent = 'Let\'s try that again... Will you be my Valentine, Fabi?';
            yesBtn.style.display = 'inline-block';
            noBtn.textContent = 'No';
            // Now, activate the running behavior
            noBtn.addEventListener('mouseover', moveButton);
        }, 3000);
    } else {
        moveButton(); // If clicked after the prank, it should still move
    }
});

yesBtn.addEventListener('click', () => {
    // Trigger confetti celebration
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        // launch a few confetti from the top of the screen
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });

        // Keep launching confetti until the duration is over
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    // Change text and hide buttons after a short delay to enjoy confetti
    setTimeout(() => {
        question.textContent = "Yay! See you on the 14th! ❤️";
        yesBtn.style.display = 'none';
        noBtn.style.display = 'none';
    }, 500);
});
