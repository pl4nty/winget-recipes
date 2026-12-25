export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MicYou-Dev',
		repo: 'MicYou',
	},
	urls: [
		'https://github.com/MicYou-Dev/MicYou/releases/download/{github.rawTag}/MicYou-Win-{version}-installer.exe',
		'https://github.com/MicYou-Dev/MicYou/releases/download/{github.rawTag}/MicYou-Win-{version}-installer.exe',
	],
});
