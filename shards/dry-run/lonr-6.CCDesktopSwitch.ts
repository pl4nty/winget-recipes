export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lonr-6',
		repo: 'cc-desktop-switch',
	},
	urls: [
		'https://github.com/lonr-6/cc-desktop-switch/releases/download/v{version}/CC-Desktop-Switch-v{version}-Windows-Setup.exe',
	],
});
