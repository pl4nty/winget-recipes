export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://trustsing.com/imonitor/',
		regex: /"\s*href="#_\d+-\d+-\d+">(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://trustsing.com/publish/iMonitor32.exe',
		'https://trustsing.com/publish/iMonitor64.exe',
	],
});
