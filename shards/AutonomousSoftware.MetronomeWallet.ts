export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/autonomoussoftware/metronome-wallet-desktop/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		source: 'github',
		owner: 'autonomoussoftware',
		repo: 'metronome-wallet-desktop',
		tag: 'v{version}',
	},
});
