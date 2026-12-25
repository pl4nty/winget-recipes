export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/Contasimple/contasimple-desktop/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/Contasimple/contasimple-desktop/releases/tag/v{version}',
	},
});
