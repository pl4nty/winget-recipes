export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://fortis-apps-studio.com/download'],
	state: {
		source: 'response-header',
		url: 'https://fortis-apps-studio.com/download',
		header: 'content-disposition',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://fortis-apps-studio.com/aide/changelog',
	},
});
