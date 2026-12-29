export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.atnsoft.com/keymanager/versions/',
		regex: /<h3>(\d+\.\d+) build (?<build>\d+)<em>/i,
	},
	version: '{version}.0.{captures.build}',
	urls: [
		{
			url: 'https://atnsoft.com/downloads/keymanager_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.atnsoft.com/keymanager/versions/',
	},
	replace: true,
});
