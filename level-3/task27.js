

let counter = document.getElementById("counter");

let count = 0;

function increment() {
    count++;
    counter.innerText = count;
}

function decrement() {
    if (count > 0) {
        count--;
        counter.innerText = count;
    }
}

function reset() {
    count = 0;
    counter.innerText = count;
}
