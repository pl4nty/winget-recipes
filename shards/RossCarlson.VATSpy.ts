export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vatspy.rosscarlson.dev/',
		regex: /href="\/files\/VATSpy-Setup-(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: [
		{
			url: 'https://vatspy.rosscarlson.dev/files/VATSpy-Setup-{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vatspy.rosscarlson.dev/#history',
	},
});
