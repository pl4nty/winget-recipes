export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stoff.pl/',
		regex: /Orbitron (\d+(?:\.\d+)+), size/i,
	},
	urls: ['https://www.stoff.pl/orbitron/files/orbitron.exe'],
});
