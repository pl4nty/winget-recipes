export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'azuyamat',
		repo: 'pace',
	},
	urls: [
		'https://github.com/azuyamat/pace/releases/download/v{version}/pace-windows-arm64.zip',
		'https://github.com/azuyamat/pace/releases/download/v{version}/pace-windows-amd64.zip',
	],
});
