export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jdalley',
		repo: 'command-palette-toggle-hdr',
	},
	urls: [
		'https://github.com/jdalley/command-palette-toggle-hdr/releases/download/{github.rawTag}/jdalley.ToggleHDRExtensionforCommandPalette_{version}.0_x64__ygjv9tpcda3x6.Msix',
	],
});
