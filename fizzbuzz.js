function updateMinSlider() {
    document.getElementById("min-display").innerText =
        document.getElementById("min-number").value;

    refreshFizzBuzz();
}

function updateMaxSlider() {
    document.getElementById("max-display").innerText =
        document.getElementById("max-number").value;

    refreshFizzBuzz();
}

function refreshFizzBuzz() {

    let minInput = document.getElementById("min-number");
    let maxInput = document.getElementById("max-number");

    let min = Number(minInput.value || 1);
    let max = Number(maxInput.value || 101);

    let container = document.getElementById("container");

    if (max === 0) {
        container.innerHTML = "";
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

    if (max > 100) {
        alert("MAX cannot exceed 100!");
        return;
    }

    if (min < 0 || max < 0) {
        alert("Please use positive values!");
        return;
    }

    container.innerHTML = "";

    for (let i = min; i <= max; i++) {

        let box = document.createElement("div");
        box.id = "myid" + i;

        if (i % 15 === 0) {
            box.innerText = i + " FizzBuzz";
            box.classList.add("fizzbuzz");
}
        else if (i % 3 === 0) {
            box.innerText = i + " Fizz";
            box.classList.add("fizz");
}
        else if (i % 5 === 0) {
            box.innerText = i + " Buzz";
            box.classList.add("buzz");
}
        else {
            box.innerText = i;
            box.classList.add("number");
}
        container.appendChild(box);
    }
}

function resetFizzBuzz() {

    document.getElementById("min-number").value = 1;
    document.getElementById("max-number").value = 100;

    document.getElementById("min-display").innerText = 1;
    document.getElementById("max-display").innerText = 100;

    document.getElementById("fizz-value").value = 3;
    document.getElementById("buzz-value").value = 5;

    refreshFizzBuzz();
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