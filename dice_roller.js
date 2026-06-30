function rollDice() {
    const numOfDice = parseInt(document.getElementById('dice').value) || 1;
    const results = document.getElementById('results');
    const imagesContainer = document.getElementById('images');
    const values = [];
    const imageTags = [];

    for (let i = 0; i < numOfDice; i++) {
        const roll = Math.floor(Math.random() * 6) + 1;
        values.push(roll);
        imageTags.push(`<img src="images/${roll}.jpg" alt="Dice ${roll}">`);
    }

    results.textContent = "You rolled: " + values.join(", ");
    imagesContainer.innerHTML = imageTags.join(" ");
}