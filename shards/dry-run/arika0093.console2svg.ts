export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arika0093',
		repo: 'console2svg',
	},
	urls: [
		'https://github.com/arika0093/console2svg/releases/download/v{version}/console2svg-win-x64.zip',
		'https://github.com/arika0093/console2svg/releases/download/v{version}/console2svg-win-arm64.zip',
	],
});
