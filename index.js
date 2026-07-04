
function add() {
    var num1 = +(document.getElementById("num1").value);
    var num2 = +(document.getElementById("num2").value);
    var result = num1 + num2;
    document.getElementById("result").innerText = "The result of addition is: " + result;
    
}

function subtract() {
    var num1 = +(document.getElementById("num1").value);
    var num2 = +(document.getElementById("num2").value);
    var result = num1 - num2;
    document.getElementById("result").innerText = "The result of subtraction is: " + result;
}

function multiply() {
    var num1 = +(document.getElementById("num1").value);
    var num2 = +(document.getElementById("num2").value);
    var result = num1 * num2;
    document.getElementById("result").innerText = "The result of multiplication is: " + result;
}

function divide() {
    var num1 = +(document.getElementById("num1").value);
    var num2 = +(document.getElementById("num2").value);
    var result = num1 / num2;
    document.getElementById("result").innerText = "The result of division is: " + result;
}