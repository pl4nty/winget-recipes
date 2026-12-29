export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://github.com/sonnylazuardi/chatgpt-desktop/raw/master/releases/chatgpt.msi'],
});
