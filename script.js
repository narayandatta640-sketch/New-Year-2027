


// Get HTML Elements
let nameInput = document.getElementById("username");
let celebrateBtn = document.getElementById("celebrateBtn");

let welcomeScreen = document.getElementById("welcomeScreen");
let celebrationScreen = document.getElementById("celebrationScreen");
let greetingScreen = document.getElementById("greetingScreen");

let displayName = document.getElementById("displayName");


// Button Click Event
celebrateBtn.addEventListener("click", function() {

    let userName = nameInput.value.trim();

    if (userName === "") {
        alert("Please enter your name!");
        return;
    }

    displayName.innerText = userName;

    // Hide First Screen
    welcomeScreen.style.display = "none";

    // Show Fireworks Screen
    celebrationScreen.style.display = "block";

    startFireworks();

    // Show Greeting After 6 Seconds
    setTimeout(function() {

        celebrationScreen.style.display = "none";
        greetingScreen.style.display = "block";

        // Automatically Speak Greeting
        speakGreeting();

    }, 6000);

});


// Fireworks Animation
function startFireworks() {

    let fireworks = document.getElementById("fireworks");
    let colors = ["#ff004c", "#ffd700", "#00e5ff", "#ff00ff"];

    let interval = setInterval(function() {

        let burst = document.createElement("div");

        burst.style.position = "absolute";
        burst.style.left = Math.random() * 100 + "%";
        burst.style.top = Math.random() * 70 + "%";
        burst.style.width = "8px";
        burst.style.height = "8px";
        burst.style.borderRadius = "50%";

        let color = colors[Math.floor(Math.random() * colors.length)];

        burst.style.background = color;
        burst.style.boxShadow = "0 0 20px " + color;

        fireworks.appendChild(burst);

        burst.animate([
            { transform: "scale(1)", opacity: 1 },
            { transform: "scale(15)", opacity: 0 }
        ], {
            duration: 1200,
            easing: "ease-out"
        });

        setTimeout(function() {
            burst.remove();
        }, 1200);

    }, 350);

    setTimeout(function() {
        clearInterval(interval);
    }, 5500);
}


// Text To Speech
function speakGreeting() {

    let message = new SpeechSynthesisUtterance();

    message.text = greetingScreen.innerText;

    message.lang = "en-US";
    message.rate = 0.9;
    message.pitch = 1;
    message.volume = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(message);
}
