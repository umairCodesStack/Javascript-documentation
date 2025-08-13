
import {multiply, divide, square, power} from './mathUtils.js';
import calcLog from './log.js';
//if you use default export, you can name it anything you want
//But only one default export is allowed per module


document.getElementById('multiply').addEventListener('click', () => {
    const a = parseFloat(document.getElementById('num1').value);
    const b = parseFloat(document.getElementById('num2').value);
    const result = multiply(a, b);
    document.getElementById('result').textContent = `Result: ${result}`;
});
document.getElementById('divide').addEventListener('click',()=>
    {
    const a = parseFloat(document.getElementById('num1').value);
    const b = parseFloat(document.getElementById('num2').value);
    const result = divide(a, b);
    document.getElementById('result').textContent = `Result: ${result}`;
 });

document.getElementById('log').addEventListener('click', () => {
    const number = parseFloat(document.getElementById('num3').value);
    try {
        const result = calcLog(number);
        document.getElementById('logResult').textContent = `Logarithm: ${result}`;
    } catch (error) {
        document.getElementById('logResult').textContent = error.message;
    }
});