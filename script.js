const toggleButton = document.querySelector("#theme-toggle");
const guaranaButton = document.querySelector("#hidden-hornet");
const guaranaContainer = document.querySelector("#guarana-container");
const hornetVoice = document.querySelector("#hornet-voice");

toggleButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");
    toggleButton.textContent = isDark ? "Light Mode" : "Dark Mode";
});

guaranaButton.addEventListener("click", () => {
    const shouldShowImage = guaranaContainer.hidden;
    guaranaContainer.hidden = !shouldShowImage;

    if (shouldShowImage) {
        hornetVoice.currentTime = 0;
        hornetVoice.play().catch((error) => {
            console.error("Unable to play the Hornet voice audio:", error);
        });
    } else {
        hornetVoice.pause();
        hornetVoice.currentTime = 0;
    }
});