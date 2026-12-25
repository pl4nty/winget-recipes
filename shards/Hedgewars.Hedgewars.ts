export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hedgewars.org/download.html',
		regex: /\/download\/releases\/Hedgewars-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.hedgewars.org/download/releases/Hedgewars-{version}.exe'],
});
