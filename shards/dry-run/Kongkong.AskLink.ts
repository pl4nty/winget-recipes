export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.asklink.com/download',
		regex: /AskLink_Full_v(?<version>\d+(?:\.\d+)+)_(?<build>[\d._]+)\.exe/i,
	},
	urls: [
		'https://dl.asklink.com/download/windows/Full/AskLink_Full_v{version}_{captures.build}.exe',
	],
});
