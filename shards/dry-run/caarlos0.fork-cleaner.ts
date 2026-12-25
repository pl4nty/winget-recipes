export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'caarlos0',
		repo: 'fork-cleaner',
	},
	urls: [
		'https://github.com/caarlos0/fork-cleaner/releases/download/v{version}/fork-cleaner_{version}_windows_arm64.zip',
		'https://github.com/caarlos0/fork-cleaner/releases/download/v{version}/fork-cleaner_{version}_windows_amd64.zip',
	],
});
