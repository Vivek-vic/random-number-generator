function generateNumber() {
    let min = parseInt(document.getElementById("min").value);
    let max = parseInt(document.getElementById("max").value);
    let result = document.getElementById("result");

    if (isNaN(min) || isNaN(max)) {
        result.innerText = "Please enter valid numbers";
        return;
    }

    if (min > max) {
        result.innerText = "Minimum should be less than maximum";
        return;
    }

    let randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    result.innerText = "Generated Number: " + randomNumber;
}
