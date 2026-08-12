import { Add } from './add.mjs';
import { Multiply } from './multiply.mjs';
import { Subtract } from './subtract.mjs';
import { Divide } from './divide.mjs';

const firstNumber = Number(process.argv[2]);
const secondNumber = Number(process.argv[3]);
const func = process.argv[4];

function Run(func) {
	switch (func) {
		case 'add':
			console.log(Add(firstNumber, secondNumber));
			break;
		case 'multiply':
			console.log(Multiply(firstNumber, secondNumber));
			break;
		case 'subtract':
			console.log(Subtract(firstNumber, secondNumber));
			break;
		case 'divide':
			console.log(Divide(firstNumber, secondNumber));
			break;
		default:
			break;
	}
}

Run(func);