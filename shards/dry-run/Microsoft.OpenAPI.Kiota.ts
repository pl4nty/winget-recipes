export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'kiota',
	},
	urls: [
		'https://github.com/microsoft/kiota/releases/download/v{version}/win-x64.zip',
		'https://github.com/microsoft/kiota/releases/download/v{version}/win-x86.zip',
		'https://github.com/microsoft/kiota/releases/download/v{version}/win-arm64.zip',
	],
});
