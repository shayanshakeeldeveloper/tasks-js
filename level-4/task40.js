function checkPrime() {

    let num = Number(document.getElementById("number").value);
    let isPrime = true;

    if (num <= 1) {
        isPrime = false;
    }
    else {

        for (let i = 2; i < num; i++) {

            if (num % i === 0) {
                isPrime = false;
                break;
            }

        }

    }

    if (isPrime) {
        document.getElementById("result").textContent = num + " is a Prime Number";
    }
    else {
        document.getElementById("result").textContent = num + " is NOT a Prime Number";
    }

}