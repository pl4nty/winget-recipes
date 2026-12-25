export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.genymotion.com/download',
		regex:
			/https:\/\/dl\.genymotion\.com\/releases\/genymotion\-(\d+(?:\.\d+)+)\/genymotion\-\1\.exe/i,
	},
	urls: [
		{
			url: 'https://dl.genymotion.com/releases/genymotion-{version}/genymotion-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.genymotion.com/changelog/desktop/3_x/',
	},
});
