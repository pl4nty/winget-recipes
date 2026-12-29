export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'http://purple-pen.org/downloads/latest_version.txt',
		regex: /purplepen-(\d+)\.exe/i,
	},
	urls: ['https://purple-pen.org/downloads/purplepen-{version}.exe'],
});
