function refreshFizzBuzz() {

    let minInput = document.getElementById("min-number");
    let maxInput = document.getElementById("max-number");

    let min = Number(minInput.value || 1);
    let max = Number(maxInput.value || 101);

    let container = document.getElementById("container");

    if (maxInput.value === "") {
        alert("Please specify MAX!");
        return;
    }

    if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max)) {
        alert("Please use whole numbers!");
        return;
    }

    if (min > max) {
        alert("MIN cannot be greater than MAX!");
        return;
    }

    if (max - min + 1 > 100) {
        alert("MAX cannot exceed 100!");
        return;
    }

    container.innerHTML = "";

    for (let i = min; i <= max; i++) {

        let box = document.createElement("div");

        if (i % 15 === 0) {
            box.textContent = "FizzBuzz";
            box.classList.add("fizzbuzz");
        }
        else if (i % 3 === 0) {
            box.textContent = "Fizz";
            box.classList.add("fizz");
        }
        else if (i % 5 === 0) {
            box.textContent = "Buzz";
            box.classList.add("buzz");
        }
        else {
            box.textContent = i;
            box.classList.add("number");
        }

        container.appendChild(box);
    }
}

function resetFizzBuzz() {

    document.getElementById("min-number").value = "";
    document.getElementById("max-number").value = "";
    document.getElementById("container").innerHTML = "";

}

function filterFizzBuzz(type) {

    let boxes = document.querySelectorAll("#container div");

    boxes.forEach(function(box) {

        if (box.classList.contains(type)) {
            box.style.display = "";
        }
        else {
            box.style.display = "none";
        }

    });
}