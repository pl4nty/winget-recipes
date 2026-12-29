export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.idefender.net/publish/iDefender.exe'],
});
