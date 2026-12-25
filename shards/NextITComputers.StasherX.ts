export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cyberland.ro/stasherx',
		regex: /href="\/SSetup\.exe"[\s\S]*?Latest version:\D*(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.cyberland.ro/SSetup.exe'],
});
