export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.csparks.com/Relative/index.html',
		regex: /RelativeSetup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.csparks.com/Relative/RelativeSetup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.csparks.com/Relative/index.html',
	},
});
