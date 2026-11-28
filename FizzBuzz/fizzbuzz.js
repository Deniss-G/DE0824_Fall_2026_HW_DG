
let container = document.getElementById("container");

for (let i = 1; i <= 100; i++) {

    let box = document.createElement("div");

    box.textContent = i;

    container.appendChild(box);

}

function generateFizzBuzz() {

    let number = document.getElementById("number").value;

    console.log(number);

}
