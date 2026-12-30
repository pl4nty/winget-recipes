export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stescobedo92',
		repo: 'jwmv',
	},
	urls: [
		'https://github.com/stescobedo92/jwmv/releases/download/v{version}/jwmv-win-x64.zip',
		'https://github.com/stescobedo92/jwmv/releases/download/v{version}/jwmv-win-arm64.zip',
	],
});
