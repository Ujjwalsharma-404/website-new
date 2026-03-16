const messages = [
    "Are you sure akkaa, don't you know me?",
    "Really sure maaa??",
    "Akkaaa please...",
    "Just think about it!",
    "If you say no, I will be really sad you know...",
    "I will be very very very sad...",
    "Ok fine, nen evaro telidu ga akka adganu le ika...",
    "Just kidding, say yes please! ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}