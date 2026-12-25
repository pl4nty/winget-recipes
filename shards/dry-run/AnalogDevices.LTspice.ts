export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://LTspice.analog.com/download/updates.txt',
		regex:
			/ProductVersion = (?<version>\d+(?:\.\d+)+)\s+URL = (?<url>https:\/\/ltspice\.analog\.com\/download\/[^\s/]+\/LTspice64\.msi)\s/i,
	},
	urls: ['{captures.url}'],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html',
	},
});
