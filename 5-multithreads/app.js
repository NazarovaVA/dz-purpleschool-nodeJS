import { performance, PerformanceObserver } from 'perf_hooks';
import { fork } from 'child_process';
import os from 'os';

const arr = Array.from({ length: 300000}, (current, index) => index + 1);

const performanceObserver = new PerformanceObserver((items) => {
	items.getEntries().forEach((entry) => {
		console.log(`${entry.name}: ${entry.duration}`)
	});
});

performanceObserver.observe({entryTypes: ['measure']});

const function1 = (array) => {
	return new Promise((resolve,reject) => {
		performance.mark('f1 start');
		let count = 0;
		for (let index = 0; index < array.length; index++) {
			if (array[index]%3 == 0) {
				count++;
			}
		};
		performance.mark('f1 end');
		performance.measure('f1', 'f1 start', 'f1 end');
		resolve(count);
	});
};

const chunkSize = Math.ceil(arr.length / os.cpus().length);

const function2 = async (array) => {
	performance.mark('f2 start');

	const promiseArr = []
	for (let index = 0; index < array.length; index+=chunkSize) {
		const promise = new Promise((resolve, reject) => {
			let resolved = false;
			const forkProcess = fork('./fork.js');
			const partArr = array.slice(index, index + chunkSize);
			forkProcess.send(partArr);
			
			const onMessage = (data) => { 
				resolved = true;
				resolve(data);
				cleanup();
			};
			const onError = (err) => { 
				reject(err); 
				cleanup();
			};
			const onExit = (code) => { 
			    if (code !== 0) {
					reject(new Error(`Process exited with code ${code}`));
					cleanup();
				} else if (code === 0 && resolved === false){
					reject(new Error('Process exited without sending result'));
					cleanup();
				}
		    };
			const cleanup = () => {
				forkProcess.off('message', onMessage);
				forkProcess.off('error', onError);
				forkProcess.off('exit', onExit);
			};
			forkProcess.on('message', onMessage);
			forkProcess.on('error', onError);
			forkProcess.on('exit', onExit);
			
		});
		promiseArr.push(promise);
	}

	const results = await Promise.all(promiseArr);
	let count = results.reduce((sum, val) => sum + val, 0);

	performance.mark('f2 end');
	performance.measure('f2', 'f2 start', 'f2 end');
	return count;
};



const main = async () => {
	await function1(arr);
	await function2(arr);
};

main();