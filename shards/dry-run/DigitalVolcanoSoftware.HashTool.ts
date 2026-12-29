export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.digitalvolcano.co.uk/hash.html',
		regex: /HashTool\.x(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.digitalvolcano.co.uk/download/HashTool.x{version}.exe'],
});
