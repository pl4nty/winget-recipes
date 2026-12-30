export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://www1.logger32.net/files/Logger32%20v4.0%20Full%20Install.exe'],
	state: { source: 'value', value: '{version}' },
});
