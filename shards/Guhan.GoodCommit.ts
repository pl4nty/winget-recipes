export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gukkey',
		repo: 'good-commit-cli',
		tagRegex: /^\./,
	},
	urls: [
		'https://github.com/Gukkey/good-commit-cli/releases/download/{github.rawTag}/good-commit-cli.exe',
	],
});
