export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://neverball.org/download',
		regex: /href="neverball-(?<version>\d+(?:\.\d+)+)\.zip"/i,
	},
	urls: [
		{
			url: 'https://neverball.org/neverball-{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://neverball.org/',
	},
});
