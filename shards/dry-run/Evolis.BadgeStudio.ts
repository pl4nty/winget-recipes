export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.evolis.com/Badgy/windows/badgestudio.exe'],
});
