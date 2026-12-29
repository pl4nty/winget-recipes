export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.atnsoft.com/textpaster/versions/',
		regex: /<h3>(\d+\.\d+) build (?<build>\d+)<em>/i,
	},
	version: '{version}.0.{captures.build}',
	urls: [
		{
			url: 'https://atnsoft.com/downloads/textpaster_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.atnsoft.com/textpaster/versions/',
	},
});
