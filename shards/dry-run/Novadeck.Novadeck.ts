export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'novadeck-org',
		repo: 'novadeck',
	},
	urls: [
		'https://github.com/novadeck-org/novadeck/releases/download/v{version}/novadeck-win-x64-setup.exe',
	],
});
