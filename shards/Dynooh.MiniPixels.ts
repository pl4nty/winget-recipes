export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://apps.dynooh.com/minipixels/',
		regex: /dynooh-minipixels-(\d+(?:\.\d+)+)-x64\.zip/i,
	},
	urls: ['https://apps.dynooh.com/downloads/dynooh-minipixels-{version}-x64.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/Kwisso911/dynooh-minipixels/releases/tag/v{version}',
	},
});
