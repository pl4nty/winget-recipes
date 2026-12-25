export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'geode-sdk',
		repo: 'cli',
	},
	urls: [
		'https://github.com/geode-sdk/cli/releases/download/v{version}/geode-cli-v{version}-win.zip',
	],
});
