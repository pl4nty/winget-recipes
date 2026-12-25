export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.zeus-software.com/downloads/nglide',
		regex: /softwareVersion">(\d+\.\d+)</i,
	},
	urls: ['https://www.zeus-software.com/files/nglide/nGlide{version|.|}_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.zeus-software.com/downloads/nglide',
	},
});
