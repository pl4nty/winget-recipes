export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FrodeHus',
		repo: 'elevate',
		method: 'api-list',
		tagRegex: /^audit-v/,
	},
	urls: [
		'https://github.com/FrodeHus/elevate/releases/download/{github.rawTag}/elevate-audit-{version}-win-x64.zip',
		'https://github.com/FrodeHus/elevate/releases/download/{github.rawTag}/elevate-audit-{version}-win-arm64.zip',
	],
});
