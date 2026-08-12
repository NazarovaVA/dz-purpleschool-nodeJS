const MyEmitter = require('events');

const firstNumber = Number(process.argv[2]);
const secondNumber = Number(process.argv[3]);
const func = process.argv[4];

const myEmitter = new MyEmitter();
myEmitter.on('add', (firstNumber, secondNumber) => {
	myEmitter.emit('result', firstNumber + secondNumber)
});

myEmitter.on('multiply', (firstNumber, secondNumber) => {
	myEmitter.emit('result', firstNumber * secondNumber)
});

myEmitter.on('subtract', (firstNumber, secondNumber) => {
	myEmitter.emit('result', firstNumber - secondNumber)
});

myEmitter.on('divide', (firstNumber, secondNumber) => {
	myEmitter.emit('result', firstNumber / secondNumber)
});

myEmitter.on('result', (res) => {
	console.log(res);
});

myEmitter.emit(func, firstNumber, secondNumber);