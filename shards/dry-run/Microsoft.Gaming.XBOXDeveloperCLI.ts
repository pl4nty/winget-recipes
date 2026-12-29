export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xbox',
		repo: 'cli',
	},
	urls: [
		'https://github.com/xbox/cli/releases/download/v{version}/xbox-win-x64.zip',
	],
});
