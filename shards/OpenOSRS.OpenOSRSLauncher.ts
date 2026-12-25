export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-osrs',
		repo: 'launcher',
	},
	urls: [
		'https://github.com/open-osrs/launcher/releases/download/{github.rawTag}/OpenOSRSSetup64.exe',
	],
});
