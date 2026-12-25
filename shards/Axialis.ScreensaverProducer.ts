export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.axialis.com/download/ssp.html',
		regex: /var s3v = "(\d+\.\d+)"/i,
	},
	urls: [
		{
			url: 'https://www.axialis.com/downloads/ScreensaverProducer-Pro.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
