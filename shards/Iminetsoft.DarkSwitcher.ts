export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iminet',
		repo: 'DarkSwitcher',
	},
	urls: [
		'https://github.com/iminet/DarkSwitcher/releases/download/{github.rawTag}/DarkSwitcher.{version}.setup.exe',
	],
});
