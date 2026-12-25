export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.bomist.app/dist/windows/latest.yml',
	},
	urls: ['https://download.bomist.app/dist/windows/BOMIST+Setup+{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.bomist.com/changelog',
	},
});
