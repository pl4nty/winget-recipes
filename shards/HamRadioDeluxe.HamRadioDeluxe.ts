export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hamradiodeluxe.com/downloads/',
		regex: /setupHRD_(?<raw>(?<major>\d)(?<minor>9|[12]\d)(?<patch>\d)0*(?<build>\d+))\.exe/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.patch}.{captures.build}',
	urls: ['https://downloads.hamradiodeluxe.com/setupHRD_{captures.raw}.exe'],
});
