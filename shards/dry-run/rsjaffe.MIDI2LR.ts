export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rsjaffe',
		repo: 'MIDI2LR',
	},
	urls: [
		'https://github.com/rsjaffe/MIDI2LR/releases/download/v{version}/MIDI2LR-{version}-windows-installer.exe',
	],
});
