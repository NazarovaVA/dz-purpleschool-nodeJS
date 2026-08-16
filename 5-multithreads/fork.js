function counter(array) {
	let count = 0;
	for (let index = 0; index < array.length; index++) {
		if (array[index]%3 == 0) {
			count++;
		}
	};
	return count;
}

process.on('message', (data) => {
    const result = counter(data);
    process.send(result, (err) => {
        if (err) console.error('Ошибка отправки:', err);
        process.disconnect();
    });
});