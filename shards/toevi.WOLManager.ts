export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'toevi',
		repo: 'WOLManager',
	},
	urls: [
		'https://github.com/toevi/WOLManager/releases/download/v{version}/WOLManager-Setup-{version}.exe',
	],
});
