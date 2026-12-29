export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JuanP-G',
		repo: 'MC-ServerLauncher',
	},
	urls: [
		'https://github.com/JuanP-G/MC-ServerLauncher/releases/download/v{version}/MC-ServerLauncher-Setup-{version}.exe',
	],
});
