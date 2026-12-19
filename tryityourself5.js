function calculate(op) {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);

    if (op == "+") {
        document.getElementById("answer").value = a + b;
    }
    else if (op == "-") {
        document.getElementById("answer").value = a - b;
    }
    else if (op == "*") {
        document.getElementById("answer").value = a * b;
    }
    else if (op == "/") {
        document.getElementById("answer").value = a / b;
    }
}