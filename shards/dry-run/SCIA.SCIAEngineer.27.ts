export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.scia.net/en/scia-engineer/downloads',
		regex: /release_(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://downloads.scia.net/support/sciaengineer/setup/27/release_{version}.zip'],
});
