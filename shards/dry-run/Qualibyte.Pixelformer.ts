export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.qualibyte.com/pixelformer/download.html',
		regex: /\s*version:\s*(\d+\.\d+\.\d+\.\d+ RC\d+)/i,
	},
	urls: ['https://downloads.qualibyte.com/Pixelformer.Setup.exe'],
});
