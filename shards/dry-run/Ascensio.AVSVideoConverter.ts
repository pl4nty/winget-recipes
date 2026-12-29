export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.avs4you.com/distributives/AVSVideoConverter.exe'],
});
