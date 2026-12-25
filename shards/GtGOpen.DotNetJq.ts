export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gtg-open',
		repo: 'dotnetjq',
	},
	urls: [
		'https://github.com/gtg-open/dotnetjq/releases/download/{github.rawTag}/dotnetjq-{version}-win-x64.zip',
		'https://github.com/gtg-open/dotnetjq/releases/download/{github.rawTag}/dotnetjq-{version}-win-arm64.zip',
	],
});
