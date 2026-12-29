export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.rocketbroadcaster.com/streaming-audio-server/download/',
		regex: /win64\/rsas-(\d+(?:\.\d+)+)-win64\.exe/i,
	},
	urls: [
		'https://www.rocketbroadcaster.com/streaming-audio-server/downloads/win64/rsas-{version}-win64.exe',
	],
});
