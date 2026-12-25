export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aethersdr',
		repo: 'AetherSDR',
	},
	urls: [
		'https://github.com/aethersdr/AetherSDR/releases/download/{github.rawTag}/AetherSDR-v{version}-Windows-x64-setup.exe',
	],
});
