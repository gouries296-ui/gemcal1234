const resultInput = document.getElementById('result');
let operator = '';
let operand1 = '';
let operand2 = '';

function appendValue(value) {
    resultInput.value += value;
}

function setOperator(op) {
    operator = op;
    operand1 = resultInput.value;
    resultInput.value = '';
}

function calculate() {
    operand2 = resultInput.value;
    let expression = operand1 + operator + operand2;
    try {
        resultInput.value = eval(expression);
    } catch (error) {
        resultInput.value = 'Error';
    }
}

function clearResult() {
    resultInput.value = '';
    operator = '';
    operand1 = '';
    operand2 = '';
}