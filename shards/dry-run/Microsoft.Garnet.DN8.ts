export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'garnet',
	},
	urls: [
		'https://github.com/microsoft/garnet/releases/download/v{version}/win-x64-based-readytorun.zip',
		'https://github.com/microsoft/garnet/releases/download/v{version}/win-arm64-based-readytorun.zip',
	],
});
