export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.scia.net/en/support/downloads',
		regex: /downloads\.scia\.net\/support\/sciaengineer\/setup\/24\/release_(24\.\d+\.\d+)\.zip/i,
	},
	urls: ['https://downloads.scia.net/support/sciaengineer/setup/24/release_{version}.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.scia.net/scia-engineer/downloads',
	},
});
