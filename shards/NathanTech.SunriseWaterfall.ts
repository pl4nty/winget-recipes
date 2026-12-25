export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://nathantech.net/products/software/sunrisewaterfall.php',
		regex: /Sunrise%20Waterfall%20v(\d+(?:\.\d+)+)%20setup\.exe/i,
	},
	urls: ['https://nathantech.net/download.php?file=Sunrise%20Waterfall%20Portable.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://nathantech.net/products/software/sunrisewaterfall.php',
	},
});
