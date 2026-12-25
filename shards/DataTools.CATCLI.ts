export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.justcat.it/releases/',
		regex: /\/releases\/cat-cli-(?<version>\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: ['https://docs.justcat.it/releases/cat-cli-{version}-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.justcat.it/releases/',
	},
});
