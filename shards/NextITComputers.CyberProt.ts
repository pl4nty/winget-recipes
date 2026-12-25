export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cyberland.ro/cyber-prot',
		regex: /href="\/CPSetup\.exe"[\s\S]*?Latest version:\D*(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.cyberland.ro/CPSetup.exe'],
});
