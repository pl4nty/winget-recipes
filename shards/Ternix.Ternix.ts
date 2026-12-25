export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/PraneethReddy-github/ternix/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/PraneethReddy-github/ternix/releases/tag/v{version}',
	},
});
