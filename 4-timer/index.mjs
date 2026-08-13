const args = process.argv.slice(2);

if ( args.length !== 3 || !(args[0].includes('h')) || !(args[1].includes('m')) || !(args[2].includes('s')) ) {
	console.log(`
	Что-то не так :(
	Использование: node app.mjs <часы>h <минуты>m <секунды>s
	Пример: node app.mjs 1h 30m 0s (означает 1 час 30 минут 0 секунд)
	`);
  process.exit(1);
}

const h = parseInt((args[0]).slice(0,-1));
const m = parseInt((args[1]).slice(0,-1));
const s = parseInt((args[2]).slice(0,-1));
if (!(h || m || s)) {
	console.log(`
	Ошибка: все аргументы должны быть в формате "числоh", "числоm", "числоs".
	Пример: node app.mjs 1h 30m 0s
	`);
	process.exit(1);
}
	
const ms = h*3600000 + m*60000 + s*1000;

setTimeout(() => {
	console.log(`Время вышло (Прошло ${h}h ${m}m ${s}s)`)
}, ms);