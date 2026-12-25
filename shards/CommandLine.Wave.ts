export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://dl.waveterm.dev/releases-w2/latest.yml',
	},
	urls: ['https://dl.waveterm.dev/releases-w2/Wave-win32-x64-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.waveterm.dev/releasenotes',
	},
});
