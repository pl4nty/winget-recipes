export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.fundels.com/en/download',
		regex: /downloads\/fundels-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://p0902003-1.s3.eu-west-1.amazonaws.com/downloads/fundels-{version}.exe'],
});
