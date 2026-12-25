export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.byond.com/download/version.txt',
		regex: /(?<version>(?<major>\d+)\.\d+)/i,
	},
	urls: [
		{
			url: 'https://www.byond.com/download/build/{captures.major}/{version}_byond.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.byond.com/docs/notes/{captures.major}.html',
	},
});
