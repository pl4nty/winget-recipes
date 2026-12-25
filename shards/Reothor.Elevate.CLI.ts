export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FrodeHus',
		repo: 'elevate',
		tagRegex: /^v(?=\d)/,
	},
	urls: [
		'https://github.com/FrodeHus/elevate/releases/download/v{version}/elevate-cli-{version}-win-x64.zip',
		'https://github.com/FrodeHus/elevate/releases/download/v{version}/elevate-cli-{version}-win-arm64.zip',
	],
});
