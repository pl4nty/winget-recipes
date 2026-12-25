export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'muslimtify-org',
		repo: 'muslimtify',
	},
	urls: [
		'https://github.com/muslimtify-org/muslimtify/releases/download/v{version}/muslimtify-{version}-setup-x64.exe',
		'https://github.com/muslimtify-org/muslimtify/releases/download/v{version}/muslimtify-{version}-setup-arm64.exe',
	],
});
