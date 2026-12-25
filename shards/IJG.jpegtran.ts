export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://jpegclub.org/jpegtran/',
		regex: /official IJG JPEG (\d+) release/i,
	},
	urls: [
		{
			url: 'https://jpegclub.org/jpegtran.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://jpegclub.org/reference/reference-sources/',
	},
});
