export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Azure',
		repo: 'azqr',
		tagRegex: /^\./,
	},
	urls: [
		'https://github.com/Azure/azqr/releases/download/v.{version}/azqr-win-amd64.zip',
		'https://github.com/Azure/azqr/releases/download/v.{version}/azqr-win-arm64.zip',
	],
});
