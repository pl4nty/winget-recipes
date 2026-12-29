export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.cypherix.com/secureit-download-center.html',
		regex: /secureit(?<version>\d+)\.(?<build>[\d._]+)\.exe/i,
	},
	urls: ['https://www.cypherix.com/download/secureit{version}.{captures.build}.exe'],
});
