export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.digitalvolcano.co.uk/download/TaskCanvas_setup.exe'],
});
