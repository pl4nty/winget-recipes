export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kukisama',
		repo: 'gh-usage',
	},
	urls: [
		'https://github.com/kukisama/gh-usage/releases/download/{github.rawTag}/gh-usage-v{version}-windows-x64.zip',
	],
});
