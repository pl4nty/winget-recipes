export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.renpy.org/latest.html',
		regex: /dl\/(?<version>\d+(?:\.\d+)+)\/renpy-\d+(?:\.\d+)+-sdk\.zip/i,
	},
	urls: [
		{
			url: 'https://www.renpy.org/dl/{version}/renpy-{version}-sdk.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.renpy.org/doc/html/changelog.html',
	},
});
